export const materialTargets = [
  {
    id: "button",
    name: { zh: "操作控件", en: "Action Control" },
    selector: '[data-lumen-example="button"]',
  },
  {
    id: "panel",
    name: { zh: "浮层面板", en: "Floating Panel" },
    selector: '[data-lumen-example="panel"]',
  },
  {
    id: "notice",
    name: { zh: "语音通知", en: "Voice Bar" },
    selector: '[data-lumen-example="notice"]',
  },
] as const;
export type MaterialTargetId = (typeof materialTargets)[number]["id"];
