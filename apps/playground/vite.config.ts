import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";
import { interLicense } from "./inter-license.ts";

export default defineConfig({
  plugins: [react(), tailwindcss(), interLicense(import.meta.url)],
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
    },
  },
  build: {
    license: { fileName: "licenses/bundled.md" },
    rollupOptions: {
      input: {
        playground: fileURLToPath(new URL("./index.html", import.meta.url)),
        agent: fileURLToPath(new URL("./examples/agent/index.html", import.meta.url)),
        dashboard: fileURLToPath(new URL("./examples/dashboard/index.html", import.meta.url)),
      },
    },
  },
});
