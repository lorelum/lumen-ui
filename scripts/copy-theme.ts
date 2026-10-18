import { copyFile } from "node:fs/promises";
for (const [source, target] of [
  ["theme.css", "theme.css"],
  ["index.js", "themes.js"],
  ["index.d.ts", "themes.d.ts"],
  ["appearance.d.ts", "appearance.d.ts"],
]) {
  await copyFile(
    new URL(`../packages/theme/dist/${source}`, import.meta.url),
    new URL(`../packages/ui/dist/${target}`, import.meta.url),
  );
}
