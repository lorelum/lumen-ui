import { createContext } from "react";
import type { MaterialColor } from "../../themes";
import type { TabsPreset } from "./presets";
export type TabsColor = MaterialColor;
export const TabsAppearanceContext = createContext<{ preset: TabsPreset; color: TabsColor } | null>(
  null,
);
