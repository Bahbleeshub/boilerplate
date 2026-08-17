// "route.ts" est le nom de fichier obligatoire pour definir un handler d'API
// dans Next.js App Router (equivalent d'une route HTTP). "[...slug]" est un
// catch-all : capture toute URL sous /api/* (ex. /api/media, /api/media/123)
// et la delegue a Payload, qui route lui-meme selon les collections definies.
// Chaque export nomme (GET, POST...) correspond a une methode HTTP — Payload
// fournit ces handlers deja implementes, on les branche simplement ici.
import config from "@payload-config";
import { REST_DELETE, REST_GET, REST_OPTIONS, REST_PATCH, REST_POST } from "@payloadcms/next/routes";

export const GET = REST_GET(config);
export const POST = REST_POST(config);
export const DELETE = REST_DELETE(config);
export const PATCH = REST_PATCH(config);
export const OPTIONS = REST_OPTIONS(config);
