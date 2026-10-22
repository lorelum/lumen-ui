import type { MaterialInput } from "../materials/types";
import { materialStyle, resolveMaterial } from "../materials/resolve";
import { useLumenTheme } from "./theme-context";
import { useMaterialInteraction } from "./use-material-interaction";

export interface UseMaterialOptions {
  interactive?: boolean;
}

export function useMaterial(material?: MaterialInput, options?: UseMaterialOptions) {
  const { theme, mode } = useLumenTheme();
  const interaction = useMaterialInteraction(Boolean(material) && options?.interactive !== false);

  return {
    "data-material": typeof material === "string" ? material : material?.preset,
    className: material ? "lumen-material relative" : undefined,
    style: material ? materialStyle(resolveMaterial(material, theme, mode)) : undefined,
    ...interaction,
  };
}
