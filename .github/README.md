# boilerplate

Template [Copier](https://copier.readthedocs.io/) pour generer de nouveaux projets sur la plateforme Hetzner/Dokploy.
Nuxt 4, FastAPI, Payload CMS, BetterAuth et l'integration Stripe/Shippo/SMTP2GO sont tous activables independamment via une serie de questions.
Chaque service genere son propre Dockerfile et son propre workflow GitHub Actions.

Voir le repo infra [`Bahbleeshub/Infra`](https://github.com/Bahbleeshub/Infra) pour les conventions de la plateforme (Postgres, Silo, Traefik, Dokploy) que ce template suppose deja provisionnees.

## Prerequis

- Python 3.11 ou plus
- [Copier](https://copier.readthedocs.io/) >= 9 : `pip install copier` (ou `uvx copier` sans installation globale)
- Docker + Docker Compose, pour lancer le projet genere en local

## Demarrage rapide

```bash
copier copy gh:Bahbleeshub/boilerplate mon-nouveau-projet
```

Copier pose une serie de questions dans un ordre logique : d'abord le nom et la description du projet, puis les toggles ci-dessous.
Repondre `y`/`Enter` garde la valeur par defaut affichee entre crochets.

Pour generer sans aucune question (utile en CI ou pour un test rapide), passer `--defaults` et fournir les reponses qui n'ont pas de defaut adapte via `--data` :

```bash
copier copy gh:Bahbleeshub/boilerplate mon-projet \
  --data project_name=mon-projet \
  --data project_description="Une description courte" \
  --defaults --trust
```

## Les toggles disponibles

Chaque toggle active ou desactive la generation de fichiers entiers, jamais une simple variable au milieu d'un fichier.
Un projet genere sans un toggle ne contient donc aucune trace du systeme correspondant.

| Toggle | Par defaut | Depend de | Effet |
|---|---|---|---|
| `active_frontend` | `true` | - | Genere `apps/web` (Nuxt 4, SSR/BFF) |
| `active_cms` | `true` | `active_frontend` | Genere Payload dans `apps/web` + le panel `apps/admin` (Next.js) en entier |
| `active_auth` | `true` | `active_frontend` | Genere BetterAuth dans `apps/web` (email/mot de passe + sessions HTTP via `/api/auth`) |
| `active_auth_google` | `true` | `active_frontend` et `active_auth` | Ajoute la connexion Google OAuth a BetterAuth |
| `active_backend` | `true` | - | Genere `apps/api` (FastAPI) |
| `active_mail` | `true` | `active_backend` | Client SMTP2GO minimal dans `apps/api` (scaffolding : dependance + config + client, pas de logique d'envoi) |
| `active_shipping` | `false` | `active_backend` | Client Shippo minimal dans `apps/api` (scaffolding uniquement) |
| `active_payment` | `false` | `active_backend` | Client Stripe minimal dans `apps/api` (scaffolding uniquement) |
| `active_silo` | `true` | - | Bucket S3-compatible Silo pour le stockage de fichiers/images |

Points a retenir sur cette hierarchie :

- Au moins un des deux toggles `active_frontend` / `active_backend` doit rester actif, sinon le projet genere serait vide.
  Copier refuse la combinaison `active_frontend=false` + `active_backend=false` avec un message d'erreur explicite.
- `active_cms` gouverne aussi `apps/admin` en entier : il n'y a pas de question separee pour le panel d'administration, car il ne fonctionne pas sans le CMS de `apps/web`.
- Postgres n'a pas de question propre : le service est genere automatiquement des que `active_backend`, `active_cms` ou `active_auth` est actif, puisque les trois en dependent.
- `active_shipping` et `active_payment` sont `false` par defaut car ce sont des besoins specifiquement marketplace, contrairement aux autres toggles qui sont utiles a la quasi-totalite des projets.
- Le scaffolding Mail/Shipping/Payment se limite a la dependance, la configuration typee (Pydantic) et un client SDK instancie : aucune route, aucun modele de donnees metier (`Vendor`, `Order`, `Payout`...) n'est genere.

## Recettes courantes

**Stack complete par defaut** (Nuxt + Payload + BetterAuth + FastAPI + mail, sans shipping/payment) :

```bash
copier copy gh:Bahbleeshub/boilerplate mon-projet
# repondre Enter a chaque question pour garder les valeurs par defaut
```

**API seule**, aucun frontend :

```bash
copier copy gh:Bahbleeshub/boilerplate mon-api \
  --data active_frontend=false \
  --data active_backend=true
```

**Frontend + CMS seuls**, sans backend FastAPI :

```bash
copier copy gh:Bahbleeshub/boilerplate mon-site \
  --data active_backend=false \
  --data active_cms=true
```

**Marketplace complet**, avec Shippo et Stripe actives :

```bash
copier copy gh:Bahbleeshub/boilerplate ma-marketplace \
  --data active_shipping=true \
  --data active_payment=true
```

**Frontend minimal**, sans CMS ni auth :

```bash
copier copy gh:Bahbleeshub/boilerplate mon-frontend \
  --data active_cms=false \
  --data active_auth=false
```

Toute combinaison ci-dessus peut etre repondue interactivement (questions affichees une a une) en omettant les `--data`, ou en combinant les deux (les `--data` fournis sautent la question correspondante, le reste reste interactif).

## Que genere le template ?

```
mon-projet/
├── apps/
│   ├── web/          — Nuxt 4, SSR/BFF (si active_frontend)
│   │   ├── payload.config.ts + payload/   — CMS (si active_cms)
│   │   └── server/utils/auth.ts           — BetterAuth (si active_auth)
│   ├── api/           — FastAPI (si active_backend)
│   └── admin/          — Next.js, panel Payload (si active_cms)
├── docker-compose.yml           — services conditionnels selon les toggles
├── .env.example                  — variables d'environnement par toggle
├── README.md                     — architecture et demarrage du projet genere
└── .github/workflows/            — CI/CD par app : lint, tests, build, deploiement Dokploy
```

Chaque service deployable a sa propre image Docker et son propre workflow de deploiement, independants les uns des autres.
Un service absent du projet genere (toggle a `false`) n'est ni construit, ni deploye : inutile de le provisionner cote infra.

## Mettre a jour un projet deja genere

```bash
cd mon-projet
copier update --trust
```

Copier compare les reponses precedentes (stockees dans `.copier-answers.yml`) a la nouvelle version du template, applique les changements et signale les conflits eventuels avec les fichiers personnalises depuis la generation.
`.env` n'est jamais ecrase par un `copier update` (voir `_skip_if_exists` dans `copier.yml`).

## Versions

Ce template suit [Semantic Versioning](https://semver.org/lang/fr/).
Voir [`CHANGELOG.md`](../CHANGELOG.md) pour le detail de chaque version.

Pour figer un projet sur une version precise plutot que la derniere disponible :

```bash
copier copy --vcs-ref v0.2.0 gh:Bahbleeshub/boilerplate mon-projet
```
