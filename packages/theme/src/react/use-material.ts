import type { MaterialColor, MaterialInput } from "../materials/types";
import { materialStyle, resolveMaterial } from "../materials/resolve";
import { useLumenTheme } from "./theme-context";
import { useMaterialInteraction } from "./use-material-interaction";

export interface UseMaterialOptions {
  /** 与材质组合的染色；material.tint 显式覆盖时优先。 */
  color?: MaterialColor;
  interactive?: boolean;
  /** 控件表面保留清楚的轮廓，不叠加使白色发灰的暗色渐变。 */
  surface?: "control";
  /** 表面的外部阴影大小；未指定时沿用材质自身的阴影强度。 */
  shadow?: "sm" | "md" | "lg" | "none";
}

export function useMaterial(material?: MaterialInput, options?: UseMaterialOptions) {
  const { theme, mode } = useLumenTheme();
  const interaction = useMaterialInteraction(Boolean(material) && options?.interactive !== false);

  return {
    "data-material-surface": material ? options?.surface : undefined,
    "data-material-shadow": material ? options?.shadow : undefined,
    "data-material": typeof material === "string" ? material : material?.preset,
    className: material ? "lumen-material relative" : undefined,
    style: material
      ? materialStyle(resolveMaterial(material, theme, mode, options?.color))
      : undefined,
    ...interaction,
  };
}
