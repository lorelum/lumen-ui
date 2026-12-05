import { expect, test } from "bun:test";
import { formatCliCommand, installCommand, packageManagers } from "./commands";

test("formats shadcn init without trailing whitespace", () => {
  expect(packageManagers.map((manager) => formatCliCommand(manager, "shadcn-init"))).toEqual([
    "bunx shadcn@latest init",
    "pnpm dlx shadcn@latest init",
    "npx shadcn@latest init",
    "yarn dlx shadcn@latest init",
  ]);
});

test("formats shadcn add and preserves the component install entry point", () => {
  const target = "@lumen-ui/button @lumen-ui/input";
  expect(formatCliCommand("pnpm", "shadcn-add", target)).toBe(
    `pnpm dlx shadcn@latest add ${target}`,
  );
  for (const manager of packageManagers) {
    expect(installCommand(manager, target)).toBe(formatCliCommand(manager, "shadcn-add", target));
  }
});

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
