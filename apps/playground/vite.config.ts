import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@lorelum/theme/styles.css": fileURLToPath(
        new URL("../../packages/theme/src/theme.css", import.meta.url),
      ),
      "@lorelum/theme": fileURLToPath(
        new URL("../../packages/theme/src/index.ts", import.meta.url),
      ),
      "@lorelum/lum-ui": fileURLToPath(new URL("../../packages/ui/src", import.meta.url)),
    },
  },
});
