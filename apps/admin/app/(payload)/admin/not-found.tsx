// "not-found.tsx" est un nom de fichier special reconnu par Next.js App
// Router : il remplace automatiquement la page 404 par defaut pour toute
// route sous ce dossier (apps/admin/app/(payload)/admin/) — ici, l'ecran
// "introuvable" propre a l'admin Payload plutot que la page 404 generique de Next.js.
import { NotFoundPage } from "@payloadcms/next/views";
import config from "@payload-config";
import { importMap } from "./importMap.js";

export default function NotFound() {
    return NotFoundPage({
        config,
        importMap,
        params: Promise.resolve({ segments: [] }),
        searchParams: Promise.resolve({}),
    });
}
