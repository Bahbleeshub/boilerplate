// Conventions de routing Next.js App Router utilisees ici :
// - "(payload)" (dossier entre parentheses) = "route group" : organise les
//   fichiers sans faire apparaitre "payload" dans l'URL finale.
// - "[[...segments]]" = catch-all OPTIONNEL : capture /admin, /admin/collections,
//   /admin/collections/media/123, etc. — TOUTE l'UI d'administration Payload
//   passe par cette seule page, qui delegue le rendu a RootPage selon l'URL.
import type { Metadata } from "next";
import { RootPage, generatePageMetadata } from "@payloadcms/next/views";
import config from "@payload-config"; // alias -> payload.config.ts (voir tsconfig.json)
import { importMap } from "../importMap.js";

type Args = {
    params: Promise<{ segments: string[] }>;
    searchParams: Promise<{ [key: string]: string | string[] }>;
};

// generateMetadata : API Next.js pour definir <title> etc. dynamiquement
// selon la page admin affichee (ex. "Media - Admin")
export const generateMetadata = ({ params, searchParams }: Args): Promise<Metadata> =>
    generatePageMetadata({ config, params, searchParams });

// importMap.js est un fichier genere par Payload (composants admin custom
// enregistres dynamiquement) — ne pas editer a la main
export default function Page({ params, searchParams }: Args) {
    return RootPage({ config, importMap, params, searchParams });
}
