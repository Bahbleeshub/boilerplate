// =============================================================================
// ESLint flat config — base sur @antfu/eslint-config (lint + formatage,
// pas de Prettier separe)
// =============================================================================

// @ts-check
import antfu from "@antfu/eslint-config";

export default antfu(
    {
        type: "app",
        vue: true,
        typescript: true,
        formatters: true,
        stylistic: {
            indent: 4,
            semi: true,
            quotes: "double",
        },
        ignores: ["**/migrations/*", "**/docs/**", "**/*.md"],
    },
    {
        rules: {
            "vue/max-attributes-per-line": ["error", {
                singleline: { max: 3 },
                multiline: { max: 1 },
            }],
            "ts/no-redeclare": "off",
            "ts/consistent-type-definitions": ["error", "type"],
            "no-console": ["warn"],
            "antfu/no-top-level-await": ["off"],
            "node/prefer-global/process": ["off"],
            "node/no-process-env": ["error"],
            "perfectionist/sort-imports": "error",
            "unicorn/filename-case": ["error", {
                cases: { kebabCase: true, camelCase: true },
                ignore: ["README.md"],
            }],
        },
    },
    {
        // Whitelist : fichiers autorises a lire process.env directement
        files: ["**/server/utils/env.ts", "**/nuxt.config.ts", "**/playwright.config.ts", "**/scripts/**"],
        rules: {
            "node/no-process-env": "off",
            "no-console": "off",
        },
    },
);
