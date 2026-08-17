// Endpoint de healthcheck Docker/Dokploy — le suffixe ".get" dans le nom du
// fichier est une convention Nitro : cette route ne repond qu'aux requetes
// GET sur /api/health (les autres methodes renverraient 405).
export default defineEventHandler(() => ({ status: "ok" }));
