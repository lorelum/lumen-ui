import { materialStyle, type MaterialParameters } from "@lorelum/lumen-ui/themes";

export interface LumenParameters extends MaterialParameters {
  radius: number;
}

export const parameterControls = [
  {
    key: "transmission",
    label: "透光度",
    min: 0,
    max: 100,
    unit: "%",
    description: "越高，背景越明显；越低，越接近实体材质。",
  },
  {
    key: "blur",
    label: "背景模糊",
    min: 0,
    max: 24,
    unit: "px",
    description: "只模糊当前材质背后的背景，不影响前景文字。",
  },
  {
    key: "highlight",
    label: "边缘高光",
    min: 0,
    max: 100,
    unit: "%",
    description: "调整边缘高光和表面反光的亮度，不改变边缘柔化范围。",
  },
  {
    key: "edgeSoftness",
    label: "边缘柔化",
    min: 0,
    max: 12,
    step: 0.25,
    unit: "px",
    description: "越小越保留清晰的细反光，越大细反光减弱、内侧柔光变宽；不影响背景模糊。",
  },
  {
    key: "shadow",
    label: "阴影深度",
    min: 0,
    max: 100,
    unit: "%",
    description: "联动阴影的透明度与扩散，不单独暴露偏移参数。",
  },
  {
    key: "radius",
    label: "圆角",
    min: 8,
    max: 80,
    unit: "px",
    description: "从圆角矩形到近似胶囊，观察光感如何贴合轮廓。",
  },
] as const;

export const backgrounds = [
  { value: "spectrum", label: "色彩" },
  { value: "grid", label: "网格" },
  { value: "plain", label: "纯色" },
] as const;
export type LumenBackground = (typeof backgrounds)[number]["value"];

export function exportLumenCss(parameters: LumenParameters, selector: string): string {
  const declarations = Object.entries({
    ...materialStyle(parameters),
    "border-radius": `${parameters.radius}px`,
  })
    .map(([name, value]) => `  ${name}: ${value};`)
    .join("\n");
  return `${selector} {\n${declarations}\n}`;
}
