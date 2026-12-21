// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { Plugin } from "vite";
// @ts-expect-error — modul JavaScript fără declarații de tip.
import { syncManifests, AVL_DIR } from "./scripts/lib/avl-documents.mjs";

/**
 * Manifestele documentelor AVL se regenerează din frontmatter la fiecare build
 * și la fiecare modificare a unui `.md` AVL în dev (STANDARD.md §6). Așa,
 * versiunea afișată pe site nu poate rămâne în urma documentului.
 */
function avlManifest(): Plugin {
  return {
    name: "avl-manifest",
    buildStart() {
      syncManifests();
    },
    configureServer(server) {
      server.watcher.add(AVL_DIR);
      server.watcher.on("change", (file) => {
        if (file.startsWith(AVL_DIR) && file.endsWith(".md")) syncManifests();
      });
    },
  };
}

export default defineConfig({
  plugins: [avlManifest()],
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
