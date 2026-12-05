import { formatCliCommand, type CommandKind } from "./commands";
import { PackageCommands } from "./PackageCommands";

export function InstallCommand({ kind, args }: { kind: CommandKind; args?: string }) {
  return <PackageCommands command={(manager) => formatCliCommand(manager, kind, args)} />;
}
