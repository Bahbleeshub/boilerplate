// =============================================================================
// Nuxt 4 — Configuration principale
// =============================================================================

import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
    compatibilityDate: "2025-01-01",

    devtools: { enabled: true },

    // @ts-expect-error TS2353 nitro est valide au runtime mais absent des types Nuxt 4
    nitro: {
        preset: "bun",
    },

    devServer: {
        host: "127.0.0.1",
        port: 3000,
    },

    modules: [
        "@nuxt/eslint",
        "@nuxt/ui",
        "@nuxt/image",
    ],

    eslint: {
        config: {
            standalone: false,
        },
    },

    vite: {
        plugins: [
            tailwindcss(),
        ],
    },
});
