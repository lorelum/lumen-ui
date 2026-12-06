import type { MaterialColor, MaterialInput } from "../materials/types";
import { applyMaterialMode, materialStyle, resolveMaterial } from "../materials/resolve";
import { useLumenTheme } from "./theme-context";
import { useMaterialInteraction } from "./use-material-interaction";

export interface UseMaterialOptions {
  /** 与材质组合的染色；material.tint 显式覆盖时优先。 */
  color?: MaterialColor;
  /** 大面积表面使用低色度的浅色／深色色阶，避免直接填充原色。 */
  colorTone?: "default" | "subtle";
  interactive?: boolean;
  /** 输入与数据展示表面保留清楚的轮廓，不叠加使白色发灰的暗色渐变。 */
  surface?: "control";
  /** 表面的外部阴影大小；未指定时沿用材质自身的阴影强度。 */
  shadow?: "sm" | "md" | "lg" | "none";
  /** 独立控制轮廓与内高光，不改变填充、模糊或外部阴影。 */
  edge?: "all" | "none";
}

export function useMaterial(material?: MaterialInput, options?: UseMaterialOptions) {
  const { theme, mode, materialMode } = useLumenTheme();
  const interaction = useMaterialInteraction(
    Boolean(material) && options?.interactive !== false && materialMode !== "flat",
  );
  const presetName = typeof material === "string" ? material : material?.preset;
  const basePreset =
    (presetName ? theme.materials?.[presetName]?.extends : undefined) ?? presetName;
  const raw = material
    ? resolveMaterial(material, theme, mode, options?.color, options?.colorTone)
    : undefined;
  const resolved = raw ? applyMaterialMode(raw, materialMode) : undefined;
  const translucent =
    resolved && resolved.transmission > 0 && resolved.transmission < 100 && resolved.highlight > 0;
  const isAccentSolid =
    raw !== undefined &&
    raw.transmission === 0 &&
    (basePreset === "tinted" || basePreset === "danger") &&
    raw.tint !== "var(--surface-solid)";
  const needsFlatOutline =
    raw !== undefined &&
    options?.edge !== "none" &&
    (basePreset === "flat" || (materialMode === "flat" && raw.highlight > 0 && !isAccentSolid));

  return {
    "data-material-surface": material ? options?.surface : undefined,
    "data-material-shadow": material ? options?.shadow : undefined,
    "data-material-edge": material ? options?.edge : undefined,
    "data-material-highlight": resolved && resolved.highlight <= 0 ? "none" : undefined,
    "data-material-translucent": translucent ? "" : undefined,
    "data-material-blur": resolved && resolved.blur > 0 ? "" : undefined,
    "data-material-outline": needsFlatOutline ? "" : undefined,
    "data-material": presetName,
    className: material ? "lumen-material relative" : undefined,
    style: resolved ? materialStyle(resolved) : undefined,
    ...interaction,
  };
}
