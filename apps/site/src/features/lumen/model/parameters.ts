import {
  materialStyle,
  type LumenPresetId,
  type MaterialParameters,
} from "@lorelum/lumen-ui/themes";

export interface LumenParameters extends MaterialParameters {
  radius: number;
}

export const parameterControls = [
  {
    key: "transmission",
    label: { zh: "透光度", en: "Transmission" },
    min: 0,
    max: 100,
    unit: "%",
    description: {
      zh: "越高越通透；越低越接近实体填充。",
      en: "Higher values let more backdrop shine through.",
    },
  },
  {
    key: "blur",
    label: { zh: "背景模糊", en: "Backdrop Blur" },
    min: 0,
    max: 24,
    unit: "px",
    description: {
      zh: "模糊玻璃背后的内容，不影响前景文字。",
      en: "Blurs content behind the surface without softening foreground text.",
    },
  },
  {
    key: "highlight",
    label: { zh: "边缘高光", en: "Edge Specular" },
    min: 0,
    max: 100,
    unit: "%",
    description: {
      zh: "调整迎光边缘反光强度。",
      en: "Controls specular reflection intensity along the rim.",
    },
  },
  {
    key: "edgeSoftness",
    label: { zh: "边缘柔化", en: "Edge Softness" },
    min: 0,
    max: 12,
    step: 0.25,
    unit: "px",
    description: {
      zh: "越小越锋利，越大内侧柔光越柔和。",
      en: "Lower values sharpen the rim; higher values widen the inner glow.",
    },
  },
  {
    key: "shadow",
    label: { zh: "阴影深度", en: "Elevation Shadow" },
    min: 0,
    max: 100,
    unit: "%",
    description: {
      zh: "联动外部阴影透明度与扩散。",
      en: "Scales ambient shadow opacity and spread.",
    },
  },
  {
    key: "radius",
    label: { zh: "圆角", en: "Corner Radius" },
    min: 8,
    max: 80,
    unit: "px",
    description: {
      zh: "从圆角卡片过渡到胶囊轮廓。",
      en: "Transitions smoothly from rounded cards to pill capsules.",
    },
  },
] as const;

export const backgrounds = [
  { value: "spectrum", label: { zh: "流体色场", en: "Spectrum" } },
  { value: "mist", label: { zh: "光雾画布", en: "Mist" } },
  { value: "grid", label: { zh: "网格", en: "Grid" } },
  { value: "plain", label: { zh: "纯色", en: "Plain" } },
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

export function exportLumenReact(parameters: LumenParameters, presetId: LumenPresetId): string {
  return [
    `const surface = useMaterial({`,
    `  preset: "${presetId}",`,
    `  tint: "${parameters.tint}",`,
    `  transmission: ${parameters.transmission},`,
    `  blur: ${parameters.blur},`,
    `  highlight: ${parameters.highlight},`,
    `  edgeSoftness: ${parameters.edgeSoftness},`,
    `  shadow: ${parameters.shadow},`,
    `});`,
    `// borderRadius: ${parameters.radius}px`,
  ].join("\n");
}
