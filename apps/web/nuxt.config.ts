// =============================================================================
// Nuxt 4 — Configuration principale
// =============================================================================

import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
    // Fige le comportement de Nuxt a une date donnee — evite qu'une mise a
    // jour de Nuxt ne change silencieusement des comportements par defaut
    compatibilityDate: "2025-01-01",

    devtools: { enabled: true },

    // @ts-expect-error TS2353 nitro est valide au runtime mais absent des types Nuxt 4
    nitro: {
        // "bun" : le serveur compile (.output/server/index.mjs) cible le
        // runtime Bun — coherent avec le Dockerfile qui lance "bun --bun run"
        preset: "bun",
    },

    devServer: {
        // 127.0.0.1 plutot que 0.0.0.0 : le serveur de dev n'ecoute que le
        // loopback local, jamais expose sur le reseau par accident
        host: "127.0.0.1",
        port: 3000,
    },

    modules: [
        "@nuxt/eslint", // integre ESLint dans le cycle de dev/build de Nuxt
        "@nuxt/ui", // bibliotheque de composants UI (boutons, formulaires...)
        "@nuxt/image", // optimisation automatique des images (<NuxtImg>)
    ],

    eslint: {
        config: {
            // false : Nuxt ne genere pas sa propre config ESLint, il complete
            // celle deja ecrite a la main dans eslint.config.mjs
            standalone: false,
        },
    },

    vite: {
        plugins: [
            tailwindcss(),
        ],
    },
});
