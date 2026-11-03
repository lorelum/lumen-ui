import { fileURLToPath, URL } from "node:url";
import { posix } from "node:path";
import { readFileSync, readdirSync } from "node:fs";
import { defineConfig } from "vite";

const manifest = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));
const externalPackages = Object.keys({ ...manifest.dependencies, ...manifest.peerDependencies });
const componentEntries = Object.fromEntries(
  readdirSync(new URL("./src/components", import.meta.url))
    .filter((name) => name.endsWith(".tsx"))
    .map((name) => [`components/${name.slice(0, -4)}`, `src/components/${name}`]),
);
const proEntries = Object.fromEntries(
  readdirSync(new URL("./src/pro", import.meta.url))
    .filter((name) => name.endsWith(".tsx"))
    .map((name) => [`pro/${name.slice(0, -4)}`, `src/pro/${name}`]),
);
export default defineConfig({
  plugins: [
    {
      name: "lumen-component-css",
      generateBundle(_options, bundle) {
        for (const output of Object.values(bundle)) {
          if (output.type !== "chunk") continue;
          const css = (output as typeof output & { viteMetadata?: { importedCss?: Set<string> } })
            .viteMetadata?.importedCss;
          if (!css?.size) continue;
          const imports = [...css]
            .map((file) => {
              const relative = posix.relative(posix.dirname(output.fileName), file);
              return `import ${JSON.stringify(relative.startsWith(".") ? relative : `./${relative}`)};`;
            })
            .join("\n");
          const directive = '"use client";';
          output.code = output.code.startsWith(directive)
            ? `${directive}\n${imports}\n${output.code.slice(directive.length)}`
            : `${imports}\n${output.code}`;
        }
      },
    },
  ],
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
    cssCodeSplit: true,
    minify: false,
    lib: {
      entry: {
        index: "src/index.ts",
        themes: "src/themes.ts",
        ...componentEntries,
        ...proEntries,
      },
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    rollupOptions: {
      external: (id) => externalPackages.some((name) => id === name || id.startsWith(`${name}/`)),
      output: { banner: '"use client";' },
    },
  },
});
