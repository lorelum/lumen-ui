import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { RegistryItem } from "./components";

export const registryProComponents = {
  "app-shell": "LumenUI AppShell",
} as const;

export type RegistryProComponentName = keyof typeof registryProComponents;

const proRoot = new URL("../../../packages/ui/src/pro/", import.meta.url);

export const proRegistrySources = Object.keys(registryProComponents).map((name) =>
  fileURLToPath(new URL(`${name}.tsx`, proRoot)),
);

export function createProRegistry(name: RegistryProComponentName): RegistryItem {
  const componentSource = new URL(`${name}.tsx`, proRoot);
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name,
    type: "registry:ui",
    title: registryProComponents[name],
    dependencies: ["cn@0.5.0"],
    files: [
      {
        path: `components/ui/pro/${name}.tsx`,
        type: "registry:ui",
        target: `@ui/pro/${name}.tsx`,
        content: readFileSync(componentSource, "utf8"),
      },
    ],
    css: {},
  };
}
