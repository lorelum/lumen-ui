import { expect, test } from "bun:test";
import { formatCliCommand, installCommand, packageManagers } from "./commands";

test("formats regular and dev dependencies for each package manager", () => {
  expect(
    packageManagers.map((manager) => formatCliCommand(manager, "pkg-add", "@lorelum/lumen-ui")),
  ).toEqual([
    "bun add @lorelum/lumen-ui",
    "pnpm add @lorelum/lumen-ui",
    "npm install @lorelum/lumen-ui",
    "yarn add @lorelum/lumen-ui",
  ]);
  expect(
    packageManagers.map((manager) => formatCliCommand(manager, "pkg-add-dev", "tailwindcss vite")),
  ).toEqual([
    "bun add -d tailwindcss vite",
    "pnpm add -D tailwindcss vite",
    "npm install -D tailwindcss vite",
    "yarn add -D tailwindcss vite",
  ]);
});

test("defaults component installation to @lorelum/lumen-ui", () => {
  for (const manager of packageManagers) {
    expect(installCommand(manager)).toBe(formatCliCommand(manager, "pkg-add", "@lorelum/lumen-ui"));
  }
});
