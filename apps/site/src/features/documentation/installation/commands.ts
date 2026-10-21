export const packageManagers = ["bun", "pnpm", "npm", "yarn"] as const;
export type PackageManager = (typeof packageManagers)[number];

export function installCommand(manager: PackageManager, target: string) {
  const runner = {
    bun: "bunx shadcn@latest add",
    pnpm: "pnpm dlx shadcn@latest add",
    npm: "npx shadcn@latest add",
    yarn: "yarn dlx shadcn@latest add",
  };
  return `${runner[manager]} ${target}`;
}
