import type { Plugin } from "vite";
import {
  createComponentRegistry,
  registryComponents,
  registrySources,
  type RegistryComponentName,
} from "../../../scripts/registry/items/components";

const names = Object.keys(registryComponents) as RegistryComponentName[];
export function lumenRegistry(): Plugin {
  return {
    name: "lumen-registry",
    buildStart() {
      for (const path of registrySources) this.addWatchFile(path);
    },
    configureServer(server) {
      for (const name of names) {
        server.middlewares.use(`/r/${name}.json`, (_request, response) => {
          response.setHeader("Content-Type", "application/json; charset=utf-8");
          response.end(JSON.stringify(createComponentRegistry(name)));
        });
      }
    },
    generateBundle() {
      for (const name of names) {
        this.emitFile({
          type: "asset",
          fileName: `r/${name}.json`,
          source: JSON.stringify(createComponentRegistry(name), null, 2),
        });
      }
    },
  };
}
