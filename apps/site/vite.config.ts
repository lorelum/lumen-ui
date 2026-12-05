import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fumadocsMdx } from "fumadocs-mdx/vite";
import { wgslVitePlugin } from "@vgpu/wgsl/loader-vite";
import { lumenRegistry } from "./registry/plugin.ts";
import { lumenMarkdown } from "./markdown/plugin.ts";
import { lumenSearch } from "./search/plugin.ts";
import { interLicense } from "../playground/inter-license.ts";

export default defineConfig({
  plugins: [
    lumenRegistry(),
    lumenMarkdown(),
    lumenSearch(),
    interLicense(import.meta.url),
    fumadocsMdx({ index: false, macro: { include: ["src/lib/source.ts"] } }),
    react(),
    tailwindcss(),
    wgslVitePlugin({ minify: true }),
  ],
  resolve: {
    alias: {
      "@lorelum/lumen-ui-tool-presets": fileURLToPath(
        new URL("../../packages/tool-presets/src/index.ts", import.meta.url),
      ),
      "@lorelum/lumen-ui-theme/styles.css": fileURLToPath(
        new URL("../../packages/theme/src/theme.css", import.meta.url),
      ),
      "@lorelum/lumen-ui-theme/react": fileURLToPath(
        new URL("../../packages/theme/src/react/index.ts", import.meta.url),
      ),
      "@lorelum/lumen-ui-theme": fileURLToPath(
        new URL("../../packages/theme/src/index.ts", import.meta.url),
      ),
      "@lorelum/lumen-ui": fileURLToPath(new URL("../../packages/ui/src", import.meta.url)),
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    license: { fileName: "licenses/bundled.md" },
    target: "esnext",
    rollupOptions: {
      input: {
        site: fileURLToPath(new URL("./index.html", import.meta.url)),
        dashboard: fileURLToPath(new URL("./examples/dashboard/index.html", import.meta.url)),
        agent: fileURLToPath(new URL("./examples/agent/index.html", import.meta.url)),
      },
    },
  },
});
