import type { Plugin } from "vite";
import {
  createComponentRegistry,
  registryComponents,
  registrySources,
  type RegistryComponentName,
} from "../../../scripts/registry/items/components.ts";
import {
  createProRegistry,
  proRegistrySources,
  registryProComponents,
  type RegistryProComponentName,
} from "../../../scripts/registry/items/pro.ts";

const names = Object.keys(registryComponents) as RegistryComponentName[];
const proNames = Object.keys(registryProComponents) as RegistryProComponentName[];
export function lumenRegistry(): Plugin {
  return {
    name: "lumen-registry",
    buildStart() {
      for (const path of [...registrySources, ...proRegistrySources]) this.addWatchFile(path);
    },
    configureServer(server) {
      for (const name of names) {
        server.middlewares.use(`/r/${name}.json`, (_request, response) => {
          response.setHeader("Content-Type", "application/json; charset=utf-8");
          response.end(JSON.stringify(createComponentRegistry(name)));
        });
      }
      for (const name of proNames) {
        server.middlewares.use(`/r/${name}.json`, (_request, response) => {
          response.setHeader("Content-Type", "application/json; charset=utf-8");
          response.end(JSON.stringify(createProRegistry(name)));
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
      for (const name of proNames) {
        this.emitFile({
          type: "asset",
          fileName: `r/${name}.json`,
          source: JSON.stringify(createProRegistry(name), null, 2),
        });
      }
    },
  };
}
