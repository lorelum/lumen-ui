export const packageManagers = ["bun", "pnpm", "npm", "yarn"] as const;
export type PackageManager = (typeof packageManagers)[number];
export type CommandKind = "shadcn-init" | "shadcn-add" | "pkg-add" | "pkg-add-dev";

const runners = { bun: "bunx", pnpm: "pnpm dlx", npm: "npx", yarn: "yarn dlx" };
const addCommands = { bun: "bun add", pnpm: "pnpm add", npm: "npm install", yarn: "yarn add" };
const devFlags = { bun: "-d", pnpm: "-D", npm: "-D", yarn: "-D" };

export function formatCliCommand(manager: PackageManager, kind: CommandKind, args = "") {
  const commands = {
    "shadcn-init": `${runners[manager]} shadcn@latest init`,
    "shadcn-add": `${runners[manager]} shadcn@latest add`,
    "pkg-add": addCommands[manager],
    "pkg-add-dev": `${addCommands[manager]} ${devFlags[manager]}`,
  };
  return [commands[kind], args.trim()].filter(Boolean).join(" ");
}

export function installCommand(manager: PackageManager, target: string) {
  return formatCliCommand(manager, "shadcn-add", target);
}
