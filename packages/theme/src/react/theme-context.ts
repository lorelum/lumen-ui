import { createContext, useContext } from "react";
import type { ThemeDefinition } from "../materials/types";

export interface LumenThemeContext {
  mode: "light" | "dark";
  theme: ThemeDefinition;
  portalContainer: HTMLDivElement | null;
}
export const ThemeContext = createContext<LumenThemeContext>({
  mode: "light",
  theme: {},
  portalContainer: null,
});
export function useLumenTheme() {
  return useContext(ThemeContext);
}
