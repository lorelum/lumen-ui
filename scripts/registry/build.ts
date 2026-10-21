import { mkdir, writeFile } from "node:fs/promises";
import { createButtonRegistry } from "./items/button";

const destination = new URL("../../packages/ui/registry/", import.meta.url);
await mkdir(destination, { recursive: true });
await writeFile(
  new URL("button.json", destination),
  JSON.stringify(createButtonRegistry(), null, 2) + "\n",
);
