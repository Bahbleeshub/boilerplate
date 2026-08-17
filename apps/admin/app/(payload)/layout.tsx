import type { ServerFunctionClient } from "payload";
import config from "@payload-config";
import { handleServerFunctions, RootLayout } from "@payloadcms/next/layouts";
import "@payloadcms/next/css";
import React from "react";
import { importMap } from "./admin/importMap.js";

type Args = { children: React.ReactNode };

// "use server" (directive React/Next.js) : marque cette fonction comme une
// Server Action — elle s'execute toujours cote serveur, meme appelee depuis
// un composant client. Payload s'en sert pour les interactions admin
// (formulaires, actions) sans exposer de route API dediee pour chacune.
const serverFunction: ServerFunctionClient = async function (args) {
    "use server";
    return handleServerFunctions({ ...args, config, importMap });
};

// Layout partage par toutes les pages sous apps/admin/app/(payload)/ —
// englobe l'UI Payload (sidebar, theme, etc.) autour du contenu de chaque page
const Layout = ({ children }: Args) => (
    <RootLayout config={config} importMap={importMap} serverFunction={serverFunction}>
        {children}
    </RootLayout>
);

export default Layout;
