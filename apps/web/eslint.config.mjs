// =============================================================================
// ESLint flat config — base sur @antfu/eslint-config (lint + formatage,
// pas de Prettier separe)
// =============================================================================

// @ts-check
import antfu from "@antfu/eslint-config";

export default antfu(
    {
        // "app" (pas "lib") : jeu de regles adapte a une application, pas a un
        // paquet publie sur npm
        type: "app",
        vue: true,
        typescript: true,
        // formatters: true delegue aussi le formatage (indentation, quotes...)
        // a ESLint — pas besoin de Prettier separe, une seule commande "lint --fix"
        formatters: true,
        stylistic: {
            indent: 4,
            semi: true,
            quotes: "double",
        },
        // Fichiers exclus du lint : migrations generees, docs, markdown
        ignores: ["**/migrations/*", "**/docs/**", "**/*.md"],
    },
    {
        rules: {
            "vue/max-attributes-per-line": ["error", {
                singleline: { max: 3 },
                multiline: { max: 1 },
            }],
            "ts/no-redeclare": "off",
            // Force `type X = {}` plutot que `interface X {}` — un seul style dans tout le repo
            "ts/consistent-type-definitions": ["error", "type"],
            "no-console": ["warn"],
            "antfu/no-top-level-await": ["off"],
            "node/prefer-global/process": ["off"],
            // Interdit process.env.XXX en dehors des fichiers whitelistes ci-dessous :
            // force a passer par env.ts (validation Zod centralisee), evite les
            // variables d'environnement non validees eparpillees dans le code
            "node/no-process-env": ["error"],
            "perfectionist/sort-imports": "error",
            // Force kebab-case ou camelCase sur les noms de fichiers — coherence du repo
            "unicorn/filename-case": ["error", {
                cases: { kebabCase: true, camelCase: true },
                ignore: ["README.md"],
            }],
        },
    },
    {
        // Whitelist : ces fichiers ONT BESOIN de lire process.env directement —
        // env.ts est justement la ou la validation Zod a lieu, et les fichiers
        // de config/scripts tournent avant que le runtime Nuxt (et donc env.ts)
        // soit disponible
        files: ["**/server/utils/env.ts", "**/nuxt.config.ts", "**/playwright.config.ts", "**/scripts/**"],
        rules: {
            "node/no-process-env": "off",
            "no-console": "off",
        },
    },
);
