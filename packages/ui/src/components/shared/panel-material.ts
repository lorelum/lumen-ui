import type { MaterialInput } from "../../themes";

/** 中性内容表面；结构部件可选 plain，不绘制第二层材质。 */
export const panelMaterials = {
  default: {
    preset: "panel",
    tint: "var(--card)",
    edgeTintStrength: 0,
    foreground: "var(--card-foreground)",
  },
  soft: {
    preset: "balanced",
    tint: "var(--card)",
    edgeTintStrength: 0,
    foreground: "var(--card-foreground)",
  },
  plain: undefined,
} satisfies Record<"default" | "soft" | "plain", MaterialInput | undefined>;
