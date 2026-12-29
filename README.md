# AtelierPro

Première version responsive d'une application de gestion d'atelier mécanique, carrosserie et peinture, basée sur le cahier des charges fourni.

## Démarrer

Python 3.10 ou plus récent est nécessaire. Dans le dossier du projet, lancer :

```powershell
python server.py
```

Puis ouvrir <http://127.0.0.1:8000>. Le serveur utilise uniquement la bibliothèque standard de Python.

Les données sont stockées dans `data/atelierpro.sqlite3` (créé au premier démarrage). À la première visite, créez le compte administrateur en renseignant votre nom, un identifiant et un mot de passe d'au moins 12 caractères. Le nom du garage est déjà défini et n'a pas à être saisi. Les prochaines visites affichent le formulaire de connexion avec le nom de la personne, son identifiant et son mot de passe.

## Modules disponibles

- Vue d'ensemble avec indicateurs, activité, rendez-vous et alertes de stock
- Ordres de réparation : création, suivi d'avancement et changement de statut
- Fiches clients et parc véhicules
- Planning des rendez-vous
- Inventaire, seuils d'alerte et réapprovisionnement
- Factures et suivi des règlements
- Indicateurs et export CSV
- Connexion nominative avec sessions et données SQLite protégées

Les comptes, mots de passe hachés et sessions sont conservés dans SQLite; une session expire après 12 heures et les tentatives de connexion sont limitées. Cette version demeure un prototype local : gestion des rôles et comptes supplémentaires, HTTPS, sauvegardes externes et notifications ne sont pas encore configurés. Le serveur écoute uniquement sur l'ordinateur local par défaut. Ne l'exposez pas au réseau ni à Internet avant d'ajouter HTTPS, les rôles et une configuration de production sécurisée.
