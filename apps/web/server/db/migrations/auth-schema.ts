// Fichier genere automatiquement par `bun run auth:generate` (CLI BetterAuth)
// a partir de la config server/utils/auth.ts.jinja — ne pas editer a la main,
// toute modification sera ecrasee au prochain "auth:generate". Ce SQL brut
// est ensuite applique en base par `bun run auth:migrate`, JAMAIS par Alembic
// (Alembic gere les tables metier de FastAPI, pas celles de BetterAuth).
//
// Les 4/5 tables ci-dessous couvrent tout le cycle de vie de l'authentification :
// - user         : comptes utilisateurs (email/mot de passe + champ custom "role")
// - session      : sessions actives (token, expiration)
// - account      : liaison vers un provider (mot de passe local OU OAuth Google)
// - verification : jetons temporaires (verification email, reset mot de passe)
// - jwks         : cles JWT utilisees par le plugin jwt() de BetterAuth

create table "user" ("id" uuid default pg_catalog.gen_random_uuid() not null primary key, "name" text not null, "email" text not null unique, "emailVerified" boolean not null, "image" text, "createdAt" timestamptz default CURRENT_TIMESTAMP not null, "updatedAt" timestamptz default CURRENT_TIMESTAMP not null, "role" text not null);

create table "session" ("id" uuid default pg_catalog.gen_random_uuid() not null primary key, "expiresAt" timestamptz not null, "token" text not null unique, "createdAt" timestamptz default CURRENT_TIMESTAMP not null, "updatedAt" timestamptz not null, "ipAddress" text, "userAgent" text, "userId" uuid not null references "user" ("id") on delete cascade);

create table "account" ("id" uuid default pg_catalog.gen_random_uuid() not null primary key, "accountId" text not null, "providerId" text not null, "userId" uuid not null references "user" ("id") on delete cascade, "accessToken" text, "refreshToken" text, "idToken" text, "accessTokenExpiresAt" timestamptz, "refreshTokenExpiresAt" timestamptz, "scope" text, "password" text, "createdAt" timestamptz default CURRENT_TIMESTAMP not null, "updatedAt" timestamptz not null);

create table "verification" ("id" uuid default pg_catalog.gen_random_uuid() not null primary key, "identifier" text not null, "value" text not null, "expiresAt" timestamptz not null, "createdAt" timestamptz default CURRENT_TIMESTAMP not null, "updatedAt" timestamptz default CURRENT_TIMESTAMP not null);

create table "jwks" ("id" uuid default pg_catalog.gen_random_uuid() not null primary key, "publicKey" text not null, "privateKey" text not null, "createdAt" timestamptz not null, "expiresAt" timestamptz);

create index "session_userId_idx" on "session" ("userId");

create index "account_userId_idx" on "account" ("userId");

create index "verification_identifier_idx" on "verification" ("identifier");