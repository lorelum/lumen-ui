import { createContext } from "react";
import type { MaterialColor } from "../../themes";
import type { ProgressSize } from "./appearance";

export const ProgressAppearanceContext = createContext<{
  size: ProgressSize;
  color: MaterialColor;
}>({ size: "default", color: "primary" });
