// =============================================================================
// Collection Media Payload CMS — exemple generique, a etendre par projet
// =============================================================================

import type { CollectionConfig } from "payload";

export const Media: CollectionConfig = {
    slug: "media",
    upload: {
        staticDir: "media",
        mimeTypes: ["image/webp", "image/jpeg", "image/png"],
        formatOptions: {
            format: "webp",
            options: { quality: 85 },
        },
        imageSizes: [
            { name: "sm", width: 400, height: undefined, position: "centre" },
            { name: "md", width: 800, height: undefined, position: "centre" },
            { name: "lg", width: 1200, height: undefined, position: "centre" },
        ],
        adminThumbnail: "sm",
    },
    access: {
        read: () => true,
    },
    fields: [
        { name: "alt", type: "text", required: true },
    ],
};
