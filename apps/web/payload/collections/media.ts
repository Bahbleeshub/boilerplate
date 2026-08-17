// =============================================================================
// Collection Media Payload CMS — exemple generique, a etendre par projet
// =============================================================================

import type { CollectionConfig } from "payload";

// "slug" = le nom de la collection dans l'admin Payload et dans l'URL de
// l'API REST/GraphQL generee (/api/media)
export const Media: CollectionConfig = {
    slug: "media",
    upload: {
        // Dossier ou les fichiers sont ecrits sur le disque local du service
        // (ou dans le bucket Silo si active_silo est actif — voir payload.config.ts)
        staticDir: "media",
        // Seuls ces formats sont acceptes a l'upload — rejette le reste (svg, pdf...)
        mimeTypes: ["image/webp", "image/jpeg", "image/png"],
        // Toute image uploadee est reconvertie en webp (plus leger) a la volee
        formatOptions: {
            format: "webp",
            options: { quality: 85 },
        },
        // Genere automatiquement 3 variantes redimensionnees a l'upload —
        // permet au frontend de charger la taille adaptee (responsive images)
        // plutot que toujours l'image originale en pleine resolution
        imageSizes: [
            { name: "sm", width: 400, height: undefined, position: "centre" },
            { name: "md", width: 800, height: undefined, position: "centre" },
            { name: "lg", width: 1200, height: undefined, position: "centre" },
        ],
        // Vignette utilisee dans la liste des fichiers de l'admin Payload
        adminThumbnail: "sm",
    },
    access: {
        // Lecture publique sans authentification — necessaire pour que le
        // frontend puisse afficher les images sans etre connecte. L'ecriture
        // (upload/suppression) reste soumise aux droits par defaut de Payload
        // (utilisateur admin authentifie uniquement)
        read: () => true,
    },
    fields: [
        // Texte alternatif obligatoire — accessibilite (lecteurs d'ecran) et SEO
        { name: "alt", type: "text", required: true },
    ],
};
