# Blind-test

Jeu de blind-test musical en un contre un, en temps réel. Projet en construction : voir [docs/PLAN.md](docs/PLAN.md).

## Démarrer en local

Il faut Docker et [pnpm 12](https://pnpm.io/installation). pnpm télécharge lui-même la bonne version de Node.js pour ce projet.

```sh
pnpm install
cp .env.example .env
pnpm dev
```

Le site est sur http://localhost:5180. La base de données (port 5433) continue de tourner après l'arrêt : `docker compose down` l'arrête sans effacer les données.

## Vérifier

| Commande | Rôle |
|---|---|
| `pnpm lint` | Règles de code et mise en forme (`pnpm format` corrige) |
| `pnpm typecheck` | Types |
| `pnpm test` | Tests unitaires et d'intégration, avec la base démarrée |
| `pnpm build` | Construction du client |
| `pnpm e2e` | Parcours dans de vrais navigateurs, avec la base démarrée |

Avant le premier `pnpm e2e` : `pnpm exec playwright install chromium webkit` (ajouter `--with-deps` sous Linux).

## Mise en ligne

`compose.prod.yaml` démarre le proxy HTTPS, l'application et la base. Les variables à définir sont dans `.env.example`.

- `docker compose -f compose.prod.yaml up -d --build --wait` démarre la pile sur un serveur.
- `./scripts/test-prod.sh` l'essaie en local (ports 80 et 443 libres), puis efface tout ce qu'il a créé.

Aucun serveur n'est encore en place : le déploiement automatique sera ajouté avec lui.
