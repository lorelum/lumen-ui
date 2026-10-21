export const materialTargets = [
  { id: "button", name: "操作控件", selector: '[data-lumen-example="button"]' },
  { id: "panel", name: "确认面板", selector: '[data-lumen-example="panel"]' },
  { id: "notice", name: "语音通知", selector: '[data-lumen-example="notice"]' },
] as const;
export type MaterialTargetId = (typeof materialTargets)[number]["id"];
