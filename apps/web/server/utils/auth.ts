// =============================================================================
// Better Auth — instance serveur (Nitro uniquement)
// Partage PAYLOAD_DATABASE_URL (postgresql://) — même PostgreSQL, schéma public
// Les 4 tables BA (user, session, account, verification) sont gérées par
// `bun run auth:migrate`, jamais par Alembic (exclure dans include_name)
// =============================================================================

import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { Pool } from "pg";
import env from "./env"; // Zod-validated — fail-fast si variable manquante

// Pool pg distinct de asyncpg (FastAPI) : même PostgreSQL, drivers différents
const pool = new Pool({
    // PAYLOAD_DATABASE_URL = postgresql:// (pas postgresql+asyncpg:// qui est Python-only)
    connectionString: env.PAYLOAD_DATABASE_URL,
    host: env.POSTGRES_SERVER,
    port: env.POSTGRES_PORT,
    user: env.POSTGRES_USER,
    password: env.POSTGRES_PASSWORD,
    database: env.POSTGRES_DB,
});

export const auth = betterAuth({
    baseURL: env.BETTER_AUTH_URL,
    secret: env.BETTER_AUTH_SECRET,

    database: pool,

    // Email + mot de passe — argon2id par défaut (standard OWASP 2024)
    emailAndPassword: {
        enabled: true,
    },

    // Google OAuth — activé par le toggle active_auth_google (les credentials
    // sont alors obligatoires dans .env, validés par env.ts)
    socialProviders: {
<% if active_auth_google %>
        google: {
            clientId: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET,
        },
<% endif %>
    },

    user: {
        additionalFields: {
            // Seul champ custom sur user — tout le reste est natif Better Auth
            // trust_level et stripe_account_id sont dans public.vendors (pas ici)
            role: {
                type: "string",
                defaultValue: "buyer", // tout nouveau compte = acheteur par défaut
                input: false, // non modifiable par l'utilisateur lui-même
            },
        },
    },

    plugins: [
        jwt({
            jwt: {
                // Payload minimal — vendor_id non inclus, lookup FastAPI via public.vendors.user_id
                definePayload: ({ user }) => ({
                    id: user.id,
                    email: user.email,
                    role: user.role,
                }),
            },
        }),
    ],

    advanced: {
        database: {
            // Forcer le type uuid PostgreSQL sur tous les IDs — cohérence avec public.vendors et FastAPI
            generateId: "uuid",
        },
    },

    // Rate limiting natif — 5 tentatives d'auth max par 60s (OWASP brute-force)
    rateLimit: {
        window: 60,
        max: 5,
    },
});