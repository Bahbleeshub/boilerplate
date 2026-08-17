import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";
import path from "path";

// __dirname = apps/admin/ — chemin absolu vers les collections partagees
const WEB_PAYLOAD_PATH = path.resolve(__dirname, "../web/payload");

const nextConfig: NextConfig = {
    // ---------------------------------------------------------------------
    // Point d'architecture central du repo : le panel admin (apps/admin)
    // n'a PAS sa propre copie des collections/migrations Payload — il les
    // importe directement depuis apps/web/payload/ via l'alias "@web-payload".
    // Ca garantit une seule source de verite pour le schema Payload (Media,
    // migrations...), partagee entre le CMS embarque dans apps/web et ce
    // panel d'administration standalone.
    //
    // Webpack (--webpack en dev, par defaut en build) : alias absolu vers
    // apps/web/payload/ pour permettre les imports cross-projet dans le monorepo.
    // Cet alias doit rester coherent avec celui declare dans tsconfig.json
    // (paths."@web-payload/*") : l'un sert a la resolution au build (Webpack),
    // l'autre a l'autocompletion/verification de types (TypeScript).
    webpack: (config) => {
        config.resolve.alias = {
            ...config.resolve.alias,
            "@web-payload": WEB_PAYLOAD_PATH,
        };
        return config;
    },
};

// withPayload() injecte la config Payload (routes admin, build hooks...)
// par-dessus la config Next.js standard definie ci-dessus
export default withPayload(nextConfig);
