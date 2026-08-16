// =============================================================================
// BetterAuth — montage HTTP de l'instance (Nitro, catch-all)
// Wiring pur, pattern officiel BetterAuth (https://www.better-auth.com/docs/
// integrations/nitro) : expose toutes les routes /api/auth/* (signup, signin,
// session, jwks...). Absent du code source KaffoMarket, ajoute ici pour que
// l'auth soit joignable en HTTP — decision 3 du plan d'implementation.
// =============================================================================

import { toWebRequest } from "h3";

import { auth } from "../../utils/auth";

export default defineEventHandler((event) => {
    // auth.handler() produit la reponse HTTP complete
    return auth.handler(toWebRequest(event));
});