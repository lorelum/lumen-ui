import { fileURLToPath, URL } from "node:url";
import { readFileSync, readdirSync } from "node:fs";
import { defineConfig } from "vite";

const manifest = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));
const externalPackages = Object.keys({ ...manifest.dependencies, ...manifest.peerDependencies });
const componentEntries = Object.fromEntries(
  readdirSync(new URL("./src/components", import.meta.url))
    .filter((name) => name.endsWith(".tsx"))
    .map((name) => [`components/${name.slice(0, -4)}`, `src/components/${name}`]),
);
export default defineConfig({
  resolve: {
    alias: {
      "@lorelum/lumen-ui-theme/react": fileURLToPath(
        new URL("../theme/src/react/index.ts", import.meta.url),
      ),
      "@lorelum/lumen-ui-theme": fileURLToPath(new URL("../theme/src/index.ts", import.meta.url)),
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    minify: false,
    lib: {
      entry: { index: "src/index.ts", themes: "src/themes.ts", ...componentEntries },
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    rollupOptions: {
      external: (id) => externalPackages.some((name) => id === name || id.startsWith(`${name}/`)),
      output: { banner: '"use client";' },
    },
  },
});
