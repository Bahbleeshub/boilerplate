// Config Vitest pour les tests UNITAIRES (composants/fonctions isoles).
// Les tests end-to-end (navigateur reel) sont geres separement par
// Playwright (playwright.config.ts) — d'ou l'exclusion de tests/e2e ci-dessous.
// defineVitestConfig (fourni par @nuxt/test-utils) plutot que defineConfig de
// Vitest directement : ajoute automatiquement le contexte Nuxt (auto-imports,
// composants...) aux tests.
import { defineVitestConfig } from "@nuxt/test-utils/config";

export default defineVitestConfig({
    test: {
        // Un projet fraichement genere n'a pas encore de tests unitaires -
        // ne pas faire echouer la CI tant qu'aucun n'a ete ajoute.
        passWithNoTests: true,
        exclude: ["tests/e2e/**", "node_modules/**"],
    },
});
