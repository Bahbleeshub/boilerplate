import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";
import path from "path";

// __dirname = apps/admin/ — chemin absolu vers les collections partagees
const WEB_PAYLOAD_PATH = path.resolve(__dirname, "../web/payload");

const nextConfig: NextConfig = {
    // Webpack (--webpack en dev, par defaut en build) : alias absolu vers
    // apps/web/payload/ pour permettre les imports cross-projet dans le monorepo.
    webpack: (config) => {
        config.resolve.alias = {
            ...config.resolve.alias,
            "@web-payload": WEB_PAYLOAD_PATH,
        };
        return config;
    },
};

export default withPayload(nextConfig);
