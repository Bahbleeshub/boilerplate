# Changelog

Toutes les modifications notables de ce template sont documentees dans ce fichier.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/), et ce projet suit [Semantic Versioning](https://semver.org/lang/fr/).

## [0.1.0] - 2026-08-13

### Ajoute

- Structure initiale du template : `apps/api` (FastAPI + uv), `apps/web` (Nuxt 4 + Payload CMS), `apps/admin` (panel Payload, Next.js).
- Questions Copier : `project_name` (slug kebab-case valide), `project_description`, `active_silo`.
- Docker : Dockerfiles multi-stage (base/dev/prod) pour les trois services, `docker-compose.yml` pour le developpement local.
- CI/CD genere : workflows phases (lint, tests unitaires, tests d'integration, tests e2e, build Docker, deploiement Dokploy via Tailscale+SSH), plus des workflows rapides par PR.
- `_skip_if_exists` sur `.env` pour proteger les personnalisations post-generation lors de `copier update`.
- CI du template lui-meme (`test-template.yml`) : `copier copy` + build Docker reel des trois services, matrice sur `active_silo`.
