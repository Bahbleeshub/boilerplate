# Changelog

Toutes les modifications notables de ce template sont documentees dans ce fichier.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/), et ce projet suit [Semantic Versioning](https://semver.org/lang/fr/).

## [0.1.4] - 2026-08-13

### Modifie

- Le stand-in local (docker-compose) et le service de test CI utilisent maintenant l'image `pgsty/silo` (le vrai produit deploye en prod, voir `docs/silo-provisioning.md` du repo infra) plutot que `minio/minio` - service renomme `silo`, healthcheck natif `silo healthcheck ready`. Les variables d'environnement restent au format `MINIO_*` (Silo les preserve a l'identique), seul le nom du service/hote Docker interne change (`minio` -> `silo`).

## [0.1.3] - 2026-08-13

### Corrige

- `ci-deploy.yml`, `frontend-ci.yml`, `admin-ci.yml`, `_phase-lint.yml` n'avaient pas le suffixe `.jinja` - GitHub Actions les executait comme workflows actifs de ce repo template lui-meme (et ils echouaient, `apps/api` etc. y sont des sources `.jinja` non rendues, pas un vrai projet).

## [0.1.2] - 2026-08-13

### Corrige

- `_exclude` remplace entierement la liste d'exclusion par defaut de Copier (pas une extension) - `copier.yml`/`copier.yaml`/`.git`/`.DS_Store`/etc. avaient cesse d'etre exclus depuis l'ajout de `CHANGELOG.md`/`test-template.yml` en 0.1.1. Repere via un `copier update` reel contre `gh:Bahbleeshub/boilerplate`, ou un fichier `.git` (marqueur de worktree Copier) et `copier.yml` se retrouvaient copies dans le projet genere.

**Migration** : un projet genere entre la 0.1.0 et la 0.1.1 aura un `copier.yml` (et potentiellement un fichier `.git`) laisses par cette regression - `copier update` ne supprime pas retroactivement un fichier qui n'aurait jamais du exister. Supprimer `copier.yml` a la main une fois apres la mise a jour vers la 0.1.2 (`rm copier.yml` puis commit) ; les projets generes a partir de la 0.1.2 ne sont pas concernes.

## [0.1.1] - 2026-08-13

### Corrige

- `apps/api` : `ENV PYTHONUNBUFFERED=1` dans le Dockerfile pour des logs visibles immediatement dans `docker logs`/Dokploy.

## [0.1.0] - 2026-08-13

### Ajoute

- Structure initiale du template : `apps/api` (FastAPI + uv), `apps/web` (Nuxt 4 + Payload CMS), `apps/admin` (panel Payload, Next.js).
- Questions Copier : `project_name` (slug kebab-case valide), `project_description`, `active_silo`.
- Docker : Dockerfiles multi-stage (base/dev/prod) pour les trois services, `docker-compose.yml` pour le developpement local.
- CI/CD genere : workflows phases (lint, tests unitaires, tests d'integration, tests e2e, build Docker, deploiement Dokploy via Tailscale+SSH), plus des workflows rapides par PR.
- `_skip_if_exists` sur `.env` pour proteger les personnalisations post-generation lors de `copier update`.
- CI du template lui-meme (`test-template.yml`) : `copier copy` + build Docker reel des trois services, matrice sur `active_silo`.
