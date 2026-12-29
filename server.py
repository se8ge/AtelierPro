from __future__ import annotations

import argparse
import hashlib
import hmac
import json
import logging
import secrets
import sqlite3
import time
from contextlib import contextmanager
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Lock
from typing import Iterator
from urllib.parse import urlparse


BASE_DIR = Path(__file__).resolve().parent
DATABASE_PATH = BASE_DIR / "data" / "atelierpro.sqlite3"
DEFAULT_GARAGE_NAME = "Atelier Garage"
COLLECTIONS = ("clients", "vehicles", "orders", "appointments", "stock", "invoices")
MAX_REQUEST_SIZE = 2 * 1024 * 1024
SESSION_COOKIE = "atelierpro_session"
SESSION_DURATION_SECONDS = 12 * 60 * 60
PASSWORD_ITERATIONS = 310_000
LOGIN_ATTEMPTS = 5
LOGIN_WINDOW_SECONDS = 15 * 60


class GarageRepository:
    """Persists the garage's collections in a local SQLite database."""

    def __init__(self, database_path: Path = DATABASE_PATH) -> None:
        self.database_path = Path(database_path)
        self.database_path.parent.mkdir(parents=True, exist_ok=True)
        with self._connection() as connection:
            connection.execute(
                """
                CREATE TABLE IF NOT EXISTS records (
                    collection TEXT NOT NULL,
                    record_id TEXT NOT NULL,
                    payload TEXT NOT NULL,
                    PRIMARY KEY (collection, record_id)
                )
                """
            )
            connection.execute(
                """
                CREATE TABLE IF NOT EXISTS app_metadata (
                    key TEXT PRIMARY KEY,
                    value TEXT NOT NULL
                )
                """
            )
            connection.execute(
                """
                CREATE TABLE IF NOT EXISTS users (
                    id TEXT PRIMARY KEY,
                    username TEXT NOT NULL UNIQUE,
                    display_name TEXT NOT NULL,
                    password_hash TEXT NOT NULL,
                    created_at INTEGER NOT NULL
                )
                """
            )
            connection.execute(
                """
                CREATE TABLE IF NOT EXISTS sessions (
                    token_hash TEXT PRIMARY KEY,
                    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                    expires_at INTEGER NOT NULL
                )
                """
            )
            connection.execute(
                "INSERT OR IGNORE INTO app_metadata (key, value) VALUES ('initialized', '0')"
            )
            connection.execute("PRAGMA foreign_keys = ON")

    @contextmanager
    def _connection(self) -> Iterator[sqlite3.Connection]:
        connection = sqlite3.connect(self.database_path, timeout=10)
        connection.execute("PRAGMA foreign_keys = ON")
        try:
            yield connection
            connection.commit()
        except Exception:
            connection.rollback()
            raise
        finally:
            connection.close()

    def read_state(self) -> tuple[dict[str, list[dict[str, object]]], bool]:
        state: dict[str, list[dict[str, object]]] = {name: [] for name in COLLECTIONS}
        with self._connection() as connection:
            rows = connection.execute(
                "SELECT collection, payload FROM records ORDER BY rowid"
            ).fetchall()
            initialized = connection.execute(
                "SELECT value FROM app_metadata WHERE key = 'initialized'"
            ).fetchone()

        for collection, payload in rows:
            state[collection].append(json.loads(payload))
        return state, initialized is not None and initialized[0] == "1"

    def replace_state(self, state: object) -> None:
        normalized = self._validate_state(state)
        with self._connection() as connection:
            connection.execute("DELETE FROM records")
            for collection in COLLECTIONS:
                connection.executemany(
                    "INSERT INTO records (collection, record_id, payload) VALUES (?, ?, ?)",
                    [
                        (collection, item["id"], json.dumps(item, ensure_ascii=False))
                        for item in normalized[collection]
                    ],
                )
            connection.execute(
                "UPDATE app_metadata SET value = '1' WHERE key = 'initialized'"
            )

    def setup_required(self) -> bool:
        with self._connection() as connection:
            return connection.execute("SELECT 1 FROM users LIMIT 1").fetchone() is None

    def create_first_admin(
        self, username: str, display_name: str, password: str
    ) -> dict[str, str]:
        normalized_username = self._validate_identity(username, display_name)
        if len(password) < 12:
            raise ValueError("Le mot de passe doit contenir au moins 12 caractères.")
        if len(password) > 256:
            raise ValueError("Le mot de passe ne peut pas dépasser 256 caractères.")
        user_id = secrets.token_hex(16)
        salt = secrets.token_bytes(16)
        password_hash = self._hash_password(password, salt)
        with self._connection() as connection:
            connection.execute("BEGIN IMMEDIATE")
            if connection.execute("SELECT 1 FROM users LIMIT 1").fetchone():
                raise PermissionError("Le compte administrateur initial existe déjà.")
            connection.execute(
                "INSERT INTO users (id, username, display_name, password_hash, created_at) "
                "VALUES (?, ?, ?, ?, ?)",
                (user_id, normalized_username, display_name.strip(), password_hash, int(time.time())),
            )
            connection.execute(
                "INSERT OR REPLACE INTO app_metadata (key, value) VALUES ('garage_name', ?)",
                (DEFAULT_GARAGE_NAME,),
            )
        return {"id": user_id, "username": normalized_username, "name": display_name.strip()}

    def authenticate(
        self, username: str, password: str, display_name: str
    ) -> dict[str, str] | None:
        normalized_username = username.strip().lower()
        with self._connection() as connection:
            row = connection.execute(
                "SELECT id, username, display_name, password_hash FROM users WHERE username = ?",
                (normalized_username,),
            ).fetchone()
        if row is None:
            self._hash_password(password, bytes(16))
            return None
        if not self._verify_password(password, row[3]) or not hmac.compare_digest(
            row[2].strip().casefold(), display_name.strip().casefold()
        ):
            return None
        return {"id": row[0], "username": row[1], "name": row[2]}

    def garage_name(self) -> str:
        with self._connection() as connection:
            row = connection.execute(
                "SELECT value FROM app_metadata WHERE key = 'garage_name'"
            ).fetchone()
        return row[0] if row else DEFAULT_GARAGE_NAME

    def create_session(self, user_id: str) -> tuple[str, int]:
        token = secrets.token_urlsafe(32)
        token_hash = hashlib.sha256(token.encode("ascii")).hexdigest()
        expires_at = int(time.time()) + SESSION_DURATION_SECONDS
        with self._connection() as connection:
            connection.execute(
                "INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)",
                (token_hash, user_id, expires_at),
            )
            connection.execute("DELETE FROM sessions WHERE expires_at <= ?", (int(time.time()),))
        return token, expires_at

    def get_session_user(self, token: str | None) -> dict[str, str] | None:
        if not token:
            return None
        token_hash = hashlib.sha256(token.encode("ascii", "ignore")).hexdigest()
        with self._connection() as connection:
            row = connection.execute(
                "SELECT users.id, users.username, users.display_name "
                "FROM sessions JOIN users ON users.id = sessions.user_id "
                "WHERE sessions.token_hash = ? AND sessions.expires_at > ?",
                (token_hash, int(time.time())),
            ).fetchone()
            connection.execute("DELETE FROM sessions WHERE expires_at <= ?", (int(time.time()),))
            garage = connection.execute(
                "SELECT value FROM app_metadata WHERE key = 'garage_name'"
            ).fetchone()
        if row is None:
            return None
        return {
            "id": row[0],
            "username": row[1],
            "name": row[2],
            "garage": garage[0] if garage else DEFAULT_GARAGE_NAME,
        }

    def delete_session(self, token: str | None) -> None:
        if not token:
            return
        token_hash = hashlib.sha256(token.encode("ascii", "ignore")).hexdigest()
        with self._connection() as connection:
            connection.execute("DELETE FROM sessions WHERE token_hash = ?", (token_hash,))

    @staticmethod
    def _validate_identity(username: str, display_name: str) -> str:
        normalized_username = username.strip().lower()
        if not 3 <= len(normalized_username) <= 64:
            raise ValueError("L’identifiant doit contenir entre 3 et 64 caractères.")
        if any(not (char.isalnum() or char in "._-@") for char in normalized_username):
            raise ValueError("L’identifiant contient des caractères non autorisés.")
        if not display_name.strip() or len(display_name.strip()) > 100:
            raise ValueError("Le nom doit contenir entre 1 et 100 caractères.")
        return normalized_username

    @staticmethod
    def _hash_password(password: str, salt: bytes) -> str:
        digest = hashlib.pbkdf2_hmac(
            "sha256", password.encode("utf-8"), salt, PASSWORD_ITERATIONS
        )
        return f"{salt.hex()}:{digest.hex()}"

    @staticmethod
    def _verify_password(password: str, encoded_hash: str) -> bool:
        salt_hex, digest_hex = encoded_hash.split(":", 1)
        actual = GarageRepository._hash_password(password, bytes.fromhex(salt_hex))
        return hmac.compare_digest(actual, encoded_hash)

    @staticmethod
    def _validate_state(state: object) -> dict[str, list[dict[str, object]]]:
        if not isinstance(state, dict):
            raise ValueError("Le contenu doit être un objet JSON.")

        normalized: dict[str, list[dict[str, object]]] = {}
        for collection in COLLECTIONS:
            records = state.get(collection, [])
            if not isinstance(records, list):
                raise ValueError(f"'{collection}' doit être une liste.")

            seen_ids: set[str] = set()
            normalized_records: list[dict[str, object]] = []
            for record in records:
                if not isinstance(record, dict):
                    raise ValueError(f"Chaque élément de '{collection}' doit être un objet.")
                record_id = record.get("id")
                if not isinstance(record_id, str) or not record_id.strip():
                    raise ValueError(f"Chaque élément de '{collection}' doit avoir un identifiant.")
                if record_id in seen_ids:
                    raise ValueError(f"Identifiant dupliqué dans '{collection}': {record_id}.")
                try:
                    json.dumps(record, ensure_ascii=False)
                except (TypeError, ValueError) as error:
                    raise ValueError(f"Élément non enregistrable dans '{collection}'.") from error
                seen_ids.add(record_id)
                normalized_records.append(record)
            normalized[collection] = normalized_records
        return normalized


class AtelierRequestHandler(BaseHTTPRequestHandler):
    repository: GarageRepository
    failed_logins: dict[str, list[float]] = {}
    login_lock = Lock()

    def do_GET(self) -> None:
        path = urlparse(self.path).path
        if path == "/api/auth/session":
            user = self.repository.get_session_user(self._session_token())
            self._send_json(
                200,
                {
                    "authenticated": user is not None,
                    "setup_required": self.repository.setup_required(),
                    "garage": self.repository.garage_name(),
                    "user": user,
                },
            )
            return
        if path == "/api/data":
            if not self._require_authentication():
                return
            state, initialized = self.repository.read_state()
            self._send_json(200, {"data": state, "initialized": initialized})
            return

        static_files = {
            "/": ("index.html", "text/html; charset=utf-8"),
            "/index.html": ("index.html", "text/html; charset=utf-8"),
            "/styles.css": ("styles.css", "text/css; charset=utf-8"),
            "/app.js": ("app.js", "text/javascript; charset=utf-8"),
        }
        asset = static_files.get(path)
        if asset is None:
            self._send_json(404, {"error": "Ressource introuvable."})
            return
        file_path = BASE_DIR / asset[0]
        try:
            content = file_path.read_bytes()
        except OSError:
            logging.exception("Impossible de lire la ressource %s", file_path)
            self._send_json(500, {"error": "Impossible de charger l'application."})
            return
        self.send_response(200)
        self.send_header("Content-Type", asset[1])
        self.send_header("Content-Length", str(len(content)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(content)

    def do_POST(self) -> None:
        path = urlparse(self.path).path
        if path not in ("/api/auth/setup", "/api/auth/login", "/api/auth/logout"):
            self._send_json(404, {"error": "Ressource introuvable."})
            return
        if not self._check_same_origin():
            self._send_json(403, {"error": "Requête d’origine non autorisée."})
            return
        payload = self._read_json()
        if payload is None:
            return

        if path == "/api/auth/setup":
            try:
                user = self.repository.create_first_admin(
                    self._string_field(payload, "username"),
                    self._string_field(payload, "name"),
                    self._string_field(payload, "password"),
                )
            except PermissionError as error:
                self._send_json(409, {"error": str(error)})
                return
            except ValueError as error:
                self._send_json(400, {"error": str(error)})
                return
            self._start_session(user)
            return

        if path == "/api/auth/login":
            if self._login_is_limited():
                self._send_json(429, {"error": "Trop de tentatives. Réessayez dans quelques minutes."})
                return
            try:
                username = self._string_field(payload, "username")
                display_name = self._string_field(payload, "name")
                password = self._string_field(payload, "password")
            except ValueError as error:
                self._send_json(400, {"error": str(error)})
                return
            user = self.repository.authenticate(username, password, display_name)
            if user is None:
                self._record_failed_login()
                self._send_json(401, {"error": "Identifiant ou mot de passe incorrect."})
                return
            self._clear_failed_logins()
            self._start_session(user)
            return

        if not self._require_authentication():
            return
        self.repository.delete_session(self._session_token())
        self._send_json(200, {"logged_out": True}, clear_session=True)

    def do_PUT(self) -> None:
        if urlparse(self.path).path != "/api/data":
            self._send_json(404, {"error": "Ressource introuvable."})
            return
        if not self._check_same_origin():
            return
        if not self._require_authentication():
            return
        payload = self._read_json()
        if payload is None:
            return
        try:
            self.repository.replace_state(payload)
        except ValueError as error:
            self._send_json(400, {"error": str(error)})
            return
        except sqlite3.Error:
            logging.exception("Erreur SQLite pendant l'enregistrement")
            self._send_json(500, {"error": "Erreur lors de l'enregistrement en base."})
            return
        self._send_json(200, {"saved": True})

    def _read_json(self) -> dict[str, object] | None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_json(400, {"error": "En-tête Content-Length invalide."})
            return None
        if length <= 0 or length > MAX_REQUEST_SIZE:
            self._send_json(413, {"error": "Taille de requête invalide ou trop importante."})
            return None
        if "application/json" not in self.headers.get("Content-Type", "").lower():
            self._send_json(415, {"error": "Le contenu doit être envoyé en JSON."})
            return None
        try:
            payload = json.loads(self.rfile.read(length))
        except (json.JSONDecodeError, UnicodeDecodeError):
            self._send_json(400, {"error": "Le document JSON est invalide."})
            return None
        if not isinstance(payload, dict):
            self._send_json(400, {"error": "Le contenu doit être un objet JSON."})
            return None
        return payload

    @staticmethod
    def _string_field(payload: dict[str, object], name: str) -> str:
        value = payload.get(name)
        if not isinstance(value, str):
            raise ValueError(f"Le champ '{name}' est obligatoire.")
        return value

    def _session_token(self) -> str | None:
        cookie = SimpleCookie()
        try:
            cookie.load(self.headers.get("Cookie", ""))
        except Exception:
            return None
        morsel = cookie.get(SESSION_COOKIE)
        return morsel.value if morsel else None

    def _require_authentication(self) -> bool:
        if self.repository.get_session_user(self._session_token()) is None:
            self._send_json(401, {"error": "Vous devez vous connecter pour accéder à ces données."})
            return False
        return True

    def _check_same_origin(self) -> bool:
        origin = self.headers.get("Origin")
        parsed_origin = urlparse(origin or "")
        if origin and parsed_origin.scheme in ("http", "https") and parsed_origin.netloc == self.headers.get("Host"):
            return True
        self._send_json(403, {"error": "Requête d’origine non autorisée."})
        return False

    def _login_is_limited(self) -> bool:
        now = time.monotonic()
        with self.login_lock:
            attempts = [
                attempt
                for attempt in self.failed_logins.get(self.client_address[0], [])
                if now - attempt < LOGIN_WINDOW_SECONDS
            ]
            self.failed_logins[self.client_address[0]] = attempts
            return len(attempts) >= LOGIN_ATTEMPTS

    def _record_failed_login(self) -> None:
        with self.login_lock:
            self.failed_logins.setdefault(self.client_address[0], []).append(time.monotonic())

    def _clear_failed_logins(self) -> None:
        with self.login_lock:
            self.failed_logins.pop(self.client_address[0], None)

    def _start_session(self, user: dict[str, str]) -> None:
        token, expires_at = self.repository.create_session(user["id"])
        self._send_json(
            200,
            {"authenticated": True, "user": self.repository.get_session_user(token)},
            set_session=(token, expires_at),
        )

    def _send_json(
        self,
        status: int,
        payload: dict[str, object],
        set_session: tuple[str, int] | None = None,
        clear_session: bool = False,
    ) -> None:
        content = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(content)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cache-Control", "no-store")
        if set_session:
            token, expires_at = set_session
            max_age = max(0, expires_at - int(time.time()))
            self.send_header(
                "Set-Cookie",
                f"{SESSION_COOKIE}={token}; HttpOnly; SameSite=Strict; Path=/; Max-Age={max_age}",
            )
        elif clear_session:
            self.send_header(
                "Set-Cookie",
                f"{SESSION_COOKIE}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0",
            )
        self.end_headers()
        self.wfile.write(content)

    def log_message(self, message: str, *args: object) -> None:
        logging.info("%s - %s", self.address_string(), message % args)


def create_server(
    host: str = "127.0.0.1",
    port: int = 8000,
    database_path: Path = DATABASE_PATH,
) -> ThreadingHTTPServer:
    repository = GarageRepository(database_path)

    class BoundRequestHandler(AtelierRequestHandler):
        failed_logins = {}
        login_lock = Lock()

    BoundRequestHandler.repository = repository
    return ThreadingHTTPServer((host, port), BoundRequestHandler)


def main() -> None:
    parser = argparse.ArgumentParser(description="Serveur local AtelierPro")
    parser.add_argument("--host", default="127.0.0.1", help="Adresse d'écoute (défaut: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=8000, help="Port HTTP (défaut: 8000)")
    arguments = parser.parse_args()

    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
    server = create_server(arguments.host, arguments.port)
    logging.info("AtelierPro disponible sur http://%s:%s", arguments.host, arguments.port)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        logging.info("Arrêt du serveur demandé.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
