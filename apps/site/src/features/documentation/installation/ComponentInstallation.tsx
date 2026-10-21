import { installCommand } from "./commands";
import { PackageCommands } from "./PackageCommands";

export function ComponentInstallation({ name }: { name: string }) {
  const target = `@lumen-ui/${name}`;
  return <PackageCommands command={(manager) => installCommand(manager, target)} />;
}
