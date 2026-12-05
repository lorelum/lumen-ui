import defaultComponents from "fumadocs-ui/mdx";
import { ComponentPreview } from "../features/documentation/components/ComponentPreview";
import { PropsTable } from "../features/documentation/components/PropsTable";
import { AppearanceControls } from "../features/appearance/AppearanceControls";
import { ComponentInstallation } from "../features/documentation/installation/ComponentInstallation";
import { InstallCommand } from "../features/documentation/installation/InstallCommand";
export const mdxComponents = {
  ...defaultComponents,
  ComponentPreview,
  PropsTable,
  AppearanceControls,
  ComponentInstallation,
  InstallCommand,
};
