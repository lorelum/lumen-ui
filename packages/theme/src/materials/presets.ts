import type { MaterialParameters } from "./types";

const opaqueControl = {
  transmission: 0,
  blur: 0,
  highlight: 34,
  edgeSoftness: 0.75,
  shadow: 20,
  foreground: "var(--primary-foreground)",
} satisfies Omit<MaterialParameters, "tint">;

// 场景材质共享同一个主题；圆角由具体组件控制。
export const lumenPresets = [
  {
    id: "clear",
    dark: {},
    name: "通透控件",
    description: "悬浮工具与轻量操作。更多透出背景，保留清楚的迎光边缘。",
    parameters: {
      tint: "var(--material-clear-tint)",
      foreground: "var(--foreground)",
      transmission: 92,
      blur: 3,
      highlight: 40,
      edgeSoftness: 1.5,
      shadow: 18,
    },
  },
  {
    id: "balanced",
    dark: {},
    name: "标准控件",
    description: "日常按钮与切换控件。平衡背景透出、雾化和表面高光。",
    parameters: {
      tint: "var(--material-balanced-tint)",
      foreground: "var(--foreground)",
      transmission: 48,
      blur: 14,
      highlight: 42,
      edgeSoftness: 3,
      shadow: 26,
    },
  },
  {
    id: "tinted",
    dark: {},
    name: "强调按钮",
    description: "主要操作。品牌色的不透明填充，保留清晰的边缘反光。",
    parameters: { ...opaqueControl, tint: "var(--primary)" },
  },
  {
    id: "danger",
    dark: {},
    name: "危险操作",
    description: "危险操作。饱和红色的不透明填充，与强调按钮使用同一材质结构。",
    parameters: {
      ...opaqueControl,
      tint: "var(--destructive)",
      foreground: "var(--destructive-foreground)",
    },
  },
  {
    id: "panel",
    dark: {},
    name: "浮层面板",
    description: "弹窗与信息浮层。更厚的浅色填充，减少背景干扰并加深浮起阴影。",
    parameters: {
      tint: "var(--material-panel-tint)",
      foreground: "var(--foreground)",
      transmission: 22,
      blur: 22,
      highlight: 44,
      edgeSoftness: 4,
      shadow: 56,
    },
  },
  {
    id: "smoked",
    dark: {},
    name: "烟色通知",
    description: "紧凑通知与语音条。以较深的中性底承接背景，保留浅色文字，边缘柔光向内缓慢过渡。",
    parameters: {
      tint: "var(--material-smoked-tint)",
      foreground: "var(--material-smoked-foreground)",
      transmission: 42,
      blur: 18,
      highlight: 36,
      edgeSoftness: 8,
      shadow: 30,
    },
  },
] as const satisfies readonly {
  id: string;
  name: string;
  description: string;
  parameters: MaterialParameters;
  dark: Partial<MaterialParameters>;
}[];

export type LumenPresetId = (typeof lumenPresets)[number]["id"];
export const defaultLumenPreset = lumenPresets[1];

/** 单组件按需退化为实色平面表面，保留 1px 轮廓与文字对比度，区别于移除表面的 plain。 */
export const flatMaterialPreset = {
  id: "flat",
  dark: {},
  name: "平面实色",
  description: "关闭模糊、透光与玻璃高光倒角的纯平面表面，保留清晰轮廓与文字对比度。",
  parameters: {
    tint: "var(--surface)",
    foreground: "var(--foreground)",
    transmission: 0,
    blur: 0,
    highlight: 0,
    edgeSoftness: 0,
    shadow: 0,
  },
} as const satisfies {
  id: "flat";
  name: string;
  description: string;
  parameters: MaterialParameters;
  dark: Partial<MaterialParameters>;
};

export function getLumenPreset(id: LumenPresetId) {
  return lumenPresets.find((item) => item.id === id) ?? defaultLumenPreset;
}
