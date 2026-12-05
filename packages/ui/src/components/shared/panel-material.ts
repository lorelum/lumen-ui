import type { MaterialInput } from "../../themes";

/** 中性内容表面；常规文档流容器不开启高开销 backdrop-filter，保留轮廓、反光与层次阴影。 */
export const panelMaterials = {
  default: {
    preset: "panel",
    tint: "var(--card)",
    transmission: 0,
    blur: 0,
    edgeTintStrength: 0,
    foreground: "var(--card-foreground)",
  },
  soft: {
    preset: "balanced",
    tint: "var(--card)",
    transmission: 18,
    blur: 0,
    edgeTintStrength: 0,
    foreground: "var(--card-foreground)",
  },
  plain: undefined,
} satisfies Record<"default" | "soft" | "plain", MaterialInput | undefined>;
