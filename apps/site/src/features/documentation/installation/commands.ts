export const packageManagers = ["bun", "pnpm", "npm", "yarn"] as const;
export type PackageManager = (typeof packageManagers)[number];
export type CommandKind = "pkg-add" | "pkg-add-dev";

const addCommands = { bun: "bun add", pnpm: "pnpm add", npm: "npm install", yarn: "yarn add" };
const devFlags = { bun: "-d", pnpm: "-D", npm: "-D", yarn: "-D" };

export function formatCliCommand(manager: PackageManager, kind: CommandKind, args = "") {
  const commands = {
    "pkg-add": addCommands[manager],
    "pkg-add-dev": `${addCommands[manager]} ${devFlags[manager]}`,
  };
  return [commands[kind], args.trim()].filter(Boolean).join(" ");
}

export function installCommand(manager: PackageManager, target = "@lorelum/lumen-ui") {
  return formatCliCommand(manager, "pkg-add", target);
}
