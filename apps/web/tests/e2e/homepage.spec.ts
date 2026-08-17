import { expect, test } from "@playwright/test";

// Test de fumee minimal : verifie juste que le serveur repond (200-299) sur
// la page d'accueil. Sert de point de depart / exemple — a completer avec de
// vrais scenarios utilisateur au fur et a mesure du projet.
test("homepage loads", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.ok()).toBeTruthy();
});
