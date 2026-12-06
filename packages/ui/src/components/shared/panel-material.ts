import type { MaterialInput } from "../../themes";

/** 中性内容表面；常规文档流容器不开启高开销 backdrop-filter，保留透光、多层高光轮廓与层次阴影。 */
export const panelMaterials = {
  default: {
    preset: "panel",
    tint: "var(--card)",
    transmission: 14,
    blur: 0,
    edgeTintStrength: 0,
    foreground: "var(--card-foreground)",
  },
  soft: {
    preset: "balanced",
    tint: "var(--card)",
    transmission: 26,
    blur: 0,
    edgeTintStrength: 0,
    foreground: "var(--card-foreground)",
  },
  plain: undefined,
} satisfies Record<"default" | "soft" | "plain", MaterialInput | undefined>;
