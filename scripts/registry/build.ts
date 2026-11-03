import { mkdir, rm, writeFile } from "node:fs/promises";
import {
  createComponentRegistry,
  registryComponents,
  type RegistryComponentName,
} from "./items/components";
import {
  createProRegistry,
  registryProComponents,
  type RegistryProComponentName,
} from "./items/pro";

const destination = new URL("../../packages/ui/registry/", import.meta.url);
await rm(destination, { recursive: true, force: true });
await mkdir(destination, { recursive: true });
for (const name of Object.keys(registryComponents) as RegistryComponentName[]) {
  await writeFile(
    new URL(`${name}.json`, destination),
    JSON.stringify(createComponentRegistry(name), null, 2) + "\n",
  );
}
for (const name of Object.keys(registryProComponents) as RegistryProComponentName[]) {
  await writeFile(
    new URL(`${name}.json`, destination),
    JSON.stringify(createProRegistry(name), null, 2) + "\n",
  );
}
