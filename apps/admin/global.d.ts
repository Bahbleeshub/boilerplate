// Type declaration for @payloadcms/next/css side-effect import
// Ce package exporte un .css sans .d.ts — cette declaration evite TS2882
// (utilise dans apps/admin/app/(payload)/layout.tsx via `import "@payloadcms/next/css"`,
// un import qui ne sert qu'a charger le fichier CSS, pas a recuperer une valeur)
declare module "@payloadcms/next/css" {}
