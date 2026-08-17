// =============================================================================
// BetterAuth — montage HTTP de l'instance (Nitro, catch-all)
// Wiring pur, pattern officiel BetterAuth (https://www.better-auth.com/docs/
// integrations/nitro) : expose toutes les routes /api/auth/* (signup, signin,
// session, jwks...). Absent du code source KaffoMarket, ajoute ici pour que
// l'auth soit joignable en HTTP — decision 3 du plan d'implementation.
//
// Convention de routing Nitro : le nom de fichier "[...all].ts" est un
// catch-all — TOUTE requete sous /api/auth/* (quelle que soit la sous-route)
// est capturee ici et deleguee a BetterAuth, qui route lui-meme en interne.
// =============================================================================

import { toWebRequest } from "h3";

import { auth } from "../../utils/auth";

export default defineEventHandler((event) => {
    // auth.handler() produit la reponse HTTP complete
    return auth.handler(toWebRequest(event));
});