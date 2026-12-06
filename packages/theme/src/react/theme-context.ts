import { createContext, useContext } from "react";
import type { MaterialMode, ThemeDefinition } from "../materials/types";

export interface LumenThemeContext {
  mode: "light" | "dark";
  pointer: boolean;
  materialMode: MaterialMode;
  theme: ThemeDefinition;
  portalContainer: HTMLDivElement | null;
}
export const ThemeContext = createContext<LumenThemeContext>({
  mode: "light",
  pointer: true,
  materialMode: "optical",
  theme: {},
  portalContainer: null,
});
export function useLumenTheme() {
  return useContext(ThemeContext);
}
