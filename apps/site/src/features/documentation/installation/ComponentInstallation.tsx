import { installCommand } from "./commands";
import { PackageCommands } from "./PackageCommands";

export function ComponentInstallation({
  packageName = "@lorelum/lumen-ui",
}: {
  name?: string;
  packageName?: string;
}) {
  return <PackageCommands command={(manager) => installCommand(manager, packageName)} />;
}
