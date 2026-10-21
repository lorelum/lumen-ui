import type { Plugin } from "vite";
import { createButtonRegistry, registrySources } from "../../../scripts/registry/items/button";

export function lumenRegistry(): Plugin {
  return {
    name: "lumen-registry",
    buildStart() {
      for (const path of registrySources) this.addWatchFile(path);
    },
    configureServer(server) {
      server.middlewares.use("/r/button.json", (_request, response) => {
        response.setHeader("Content-Type", "application/json; charset=utf-8");
        response.end(JSON.stringify(createButtonRegistry()));
      });
    },
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "r/button.json",
        source: JSON.stringify(createButtonRegistry(), null, 2),
      });
    },
  };
}
