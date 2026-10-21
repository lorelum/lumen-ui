import type { MaterialInput } from "../materials/types";
import { materialStyle, resolveMaterial } from "../materials/resolve";
import { useLumenTheme } from "./theme-context";

export function useMaterial(material?: MaterialInput) {
  const { theme, mode } = useLumenTheme();
  return {
    "data-material": typeof material === "string" ? material : material?.preset,
    className: material ? "lumen-material relative" : undefined,
    style: material ? materialStyle(resolveMaterial(material, theme, mode)) : undefined,
  };
}
