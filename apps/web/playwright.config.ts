// Configuration Playwright — tests end-to-end (pilotage d'un vrai navigateur),
// a distinguer des tests unitaires Vitest (vitest.config.ts)
import { defineConfig } from "@playwright/test";

export default defineConfig({
    // Seuls les fichiers *.spec.ts sous tests/e2e/ sont consideres comme des tests e2e
    testDir: "./tests/e2e",
    use: {
        // BASE_URL permet de faire tourner les memes tests contre un
        // environnement de staging/prod plutot que le serveur local par defaut
        baseURL: process.env.BASE_URL ?? "http://localhost:3000",
    },
    // Rapport HTML genere apres coup, jamais ouvert automatiquement (utile en CI)
    reporter: [["html", { outputFolder: "playwright-report", open: "never" }]],
});
