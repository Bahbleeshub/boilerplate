import { defineVitestConfig } from "@nuxt/test-utils/config";

export default defineVitestConfig({
    test: {
        // Un projet fraichement genere n'a pas encore de tests unitaires -
        // ne pas faire echouer la CI tant qu'aucun n'a ete ajoute.
        passWithNoTests: true,
        exclude: ["tests/e2e/**", "node_modules/**"],
    },
});
