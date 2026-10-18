import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fumadocsMdx } from "fumadocs-mdx/vite";

export default defineConfig({
  plugins: [
    fumadocsMdx({ index: false, macro: { include: ["src/lib/source.ts"] } }),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@lorelum/theme/styles.css": fileURLToPath(
        new URL("../../packages/theme/src/theme.css", import.meta.url),
      ),
      "@lorelum/theme": fileURLToPath(
        new URL("../../packages/theme/src/index.ts", import.meta.url),
      ),
      "@lorelum/lum-ui": fileURLToPath(new URL("../../packages/ui/src", import.meta.url)),
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    target: "esnext",
    rollupOptions: {
      input: {
        site: fileURLToPath(new URL("./index.html", import.meta.url)),
        dashboard: fileURLToPath(new URL("./examples/dashboard/index.html", import.meta.url)),
      },
    },
  },
});
