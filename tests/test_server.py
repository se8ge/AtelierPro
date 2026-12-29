import http.client
import json
import tempfile
import threading
import unittest
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen

from server import COLLECTIONS, DEFAULT_GARAGE_NAME, GarageRepository, create_server


class GarageRepositoryTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temporary_directory = tempfile.TemporaryDirectory()
        self.database_path = Path(self.temporary_directory.name) / "atelierpro.sqlite3"
        self.repository = GarageRepository(self.database_path)

    def tearDown(self) -> None:
        self.temporary_directory.cleanup()

    def test_state_persists_between_repository_instances(self) -> None:
        state = {collection: [] for collection in COLLECTIONS}
        state["clients"] = [{"id": "C-1", "name": "Client démo"}]

        self.repository.replace_state(state)
        restored, initialized = GarageRepository(self.database_path).read_state()

        self.assertTrue(initialized)
        self.assertEqual(restored, state)

    def test_duplicate_ids_are_rejected_without_changing_saved_data(self) -> None:
        original = {collection: [] for collection in COLLECTIONS}
        original["clients"] = [{"id": "C-1", "name": "Client enregistré"}]
        self.repository.replace_state(original)

        invalid = {collection: [] for collection in COLLECTIONS}
        invalid["clients"] = [{"id": "C-2"}, {"id": "C-2"}]
        with self.assertRaisesRegex(ValueError, "Identifiant dupliqué"):
            self.repository.replace_state(invalid)

        restored, initialized = self.repository.read_state()
        self.assertTrue(initialized)
        self.assertEqual(restored, original)

    def test_invalid_collection_is_rejected(self) -> None:
        state = {collection: [] for collection in COLLECTIONS}
        state["stock"] = {"id": "ST-1"}

        with self.assertRaisesRegex(ValueError, "'stock' doit être une liste"):
            self.repository.replace_state(state)

    def test_first_admin_password_is_hashed_and_session_can_be_revoked(self) -> None:
        user = self.repository.create_first_admin(
            "GarageAdmin", "Alex Dupont", "mot-de-passe-tres-solide"
        )

        self.assertFalse(self.repository.setup_required())
        self.assertEqual(
            self.repository.authenticate("garageadmin", "mot-de-passe-tres-solide", "Alex Dupont"),
            user,
        )
        self.assertIsNone(
            self.repository.authenticate("garageadmin", "incorrect", "Alex Dupont")
        )
        self.assertIsNone(
            self.repository.authenticate(
                "garageadmin", "mot-de-passe-tres-solide", "Autre nom"
            )
        )

        token, _ = self.repository.create_session(user["id"])
        self.assertEqual(self.repository.get_session_user(token)["garage"], DEFAULT_GARAGE_NAME)
        self.repository.delete_session(token)
        self.assertIsNone(self.repository.get_session_user(token))

    def test_first_admin_can_only_be_created_once(self) -> None:
        self.repository.create_first_admin(
            "garageadmin", "Alex Dupont", "mot-de-passe-tres-solide"
        )

        with self.assertRaisesRegex(PermissionError, "existe déjà"):
            self.repository.create_first_admin(
                "secondadmin", "Sam Martin", "autre-mot-de-passe-long"
            )

    def test_first_admin_rejects_short_password(self) -> None:
        with self.assertRaisesRegex(ValueError, "au moins 12 caractères"):
            self.repository.create_first_admin("garageadmin", "Alex Dupont", "trop-court")


class AuthenticationEndpointTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temporary_directory = tempfile.TemporaryDirectory()
        database_path = Path(self.temporary_directory.name) / "atelierpro.sqlite3"
        self.server = create_server("127.0.0.1", 0, database_path)
        self.server_thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.server_thread.start()
        self.base_url = f"http://127.0.0.1:{self.server.server_address[1]}"

    def tearDown(self) -> None:
        self.server.shutdown()
        self.server.server_close()
        self.server_thread.join(timeout=2)
        self.temporary_directory.cleanup()

    def request(self, path: str, method: str = "GET", payload: dict | None = None, cookie: str = ""):
        body = json.dumps(payload).encode("utf-8") if payload is not None else None
        headers = {"Origin": self.base_url}
        if body is not None:
            headers["Content-Type"] = "application/json"
        if cookie:
            headers["Cookie"] = cookie
        return urlopen(Request(f"{self.base_url}{path}", data=body, headers=headers, method=method))

    def test_api_requires_login_and_setup_creates_protected_session(self) -> None:
        with self.assertRaises(HTTPError) as response:
            self.request("/api/data")
        self.assertEqual(response.exception.code, 401)

        setup = self.request(
            "/api/auth/setup",
            "POST",
            {
                "name": "Alex Dupont",
                "username": "alex",
                "password": "un-mot-de-passe-solide",
            },
        )
        self.assertEqual(setup.status, 200)
        cookie = setup.headers["Set-Cookie"].split(";", 1)[0]
        self.assertIn("HttpOnly", setup.headers["Set-Cookie"])
        self.assertIn("SameSite=Strict", setup.headers["Set-Cookie"])

        state = json.loads(self.request("/api/data", cookie=cookie).read())
        self.assertFalse(state["initialized"])
        self.assertEqual(state["data"]["clients"], [])

        self.request("/api/auth/logout", "POST", {}, cookie)
        with self.assertRaises(HTTPError) as response:
            self.request("/api/data", cookie=cookie)
        self.assertEqual(response.exception.code, 401)

    def test_setup_and_login_reject_untrusted_origin_and_bad_credentials(self) -> None:
        payload = {
            "name": "Alex Dupont",
            "username": "alex",
            "password": "un-mot-de-passe-solide",
        }
        request = Request(
            f"{self.base_url}/api/auth/setup",
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json", "Origin": "http://example.test"},
            method="POST",
        )
        with self.assertRaises(HTTPError) as response:
            urlopen(request)
        self.assertEqual(response.exception.code, 403)

        self.request("/api/auth/setup", "POST", payload)
        with self.assertRaises(HTTPError) as response:
            self.request(
                "/api/auth/login",
                "POST",
                {"name": "Alex Dupont", "username": "alex", "password": "mauvais-mot-de-passe"},
            )
        self.assertEqual(response.exception.code, 401)


if __name__ == "__main__":
    unittest.main()
