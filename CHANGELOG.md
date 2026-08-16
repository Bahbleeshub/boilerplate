# Changelog

Toutes les modifications notables de ce template sont documentees dans ce fichier.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/), et ce projet suit [Semantic Versioning](https://semver.org/lang/fr/).

## [0.2.0] - 2026-08-16

### Ajoute

- Huit nouvelles questions Copier, chacune gouvernant la generation de fichiers entiers (via `_exclude` conditionnel, jamais de variable par fichier) :
  - `active_frontend` (Nuxt, `apps/web` entier), `active_cms` (Payload, `apps/web/payload*` + `apps/admin` entier, imbriquee sur `active_frontend`), `active_auth` (BetterAuth, imbriquee sur `active_frontend`) avec `active_auth_google` (OAuth Google, imbriquee sur `active_auth`), `active_backend` (FastAPI, `apps/api` entier), `active_mail` (SMTP2GO, scaffolding), `active_shipping` (Shippo, scaffolding), `active_payment` (Stripe, scaffolding).
- `active_shipping` et `active_payment` sont `false` par defaut (besoins specifiquement marketplace) ; tous les autres toggles sont `true` par defaut — un `copier copy` sans reponse explicite preserve donc le comportement 0.1.x.
- Un `validator` inter-question empeche `active_frontend=false` et `active_backend=false` simultanes (projet vide).
- Postgres reste sans question propre : le service `postgres` est genere des que `active_backend`, `active_cms` **ou** `active_auth` est actif (BetterAuth persiste en base, au meme titre que FastAPI/Payload — decision 1 du plan, etendue a l'auth).
- BetterAuth dans `apps/web` : instance serveur (`server/utils/auth.ts`), schema de migration (`server/db/migrations/auth-schema.ts`), scripts `auth:generate`/`auth:migrate`, dependances `better-auth`/`pg`, et montage HTTP Nitro `server/api/auth/[...all].ts` (wiring officiel BetterAuth, absent de KaffoMarket — decision 3 du plan).
- Clients SDK minimaux dans `apps/api` suivant le pattern singleton lazy de `app/db/session.py` : `app/core/mail.py` (aiosmtplib), `app/core/shippo_client.py` (SDK officiel), `app/core/stripe_client.py` (StripeClient).
- Les champs `Settings`, sections `.env.example` et commentaires `README.md` sont generes par toggle et par app.

### Corrige

- Gaps du source KaffoMarket, corriges dans le template (amelioration du template, pas regression de fidelite) :
  - SMTP2GO : les variables `SMTP2GO_HOST/PORT/USER/PASSWORD` et `SMTP_FROM` etaient documentees dans `.env.example` mais jamais lues dans `Settings` — ajoutees, avec fail-fast au demarrage.
  - Stripe : `STRIPE_PUBLISHABLE_KEY` et `STRIPE_PLATFORM_FEE_PERCENT` etaient documentees mais jamais lues — ajoutees a `Settings`.
  - Google OAuth : avec le toggle `active_auth_google`, `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET` deviennent obligatoires (fin du spread conditionnel silencieux du source KaffoMarket — le toggle est explicite, une absence de credentials ne doit plus desactiver la feature sans bruit).
- CI generee par app : les workflows de phase (`_phase-lint`, `_phase-unit-tests`, `_phase-integration`, `_phase-e2e`, `_phase-build`, `_phase-deploy`) et `ci-deploy.yml` ne references plus `apps/api`/`apps/web`/`apps/admin` en dur — jobs, matrice build/deploy et chaine `needs:` adaptees aux toggles (une app desactivee ne produit ni job, ni image, ni deploy).
- `backend-ci.yml` fournit les variables d'environnement requises par `Settings` selon les toggles (les tests unitaires/integration du projet genere plantaient sans elles).

### Modifie

- `docker-compose.yml` genere par toggle : services `postgres`/`silo`/`api`/`web`/`admin` conditionnels, sans reference a un service absent.
- `test-template.yml` (CI du template lui-meme) : matrice de 5 combinaisons representatives au lieu du seul toggle `active_silo`, avec `--vcs-ref HEAD` pour que la CI valide le contenu de la PR (pas le dernier tag).
- `README.md` genere : tableau des toggles effectifs, arborescence et commandes locales conditionnelles.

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
