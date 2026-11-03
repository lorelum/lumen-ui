export interface DemoModel {
  id: string;
  name: string;
  description: string;
  capabilities: string[];
}
export const agentModels: DemoModel[] = [
  { id: "standard", name: "Lumen Standard", description: "日常整理与问答", capabilities: ["文字"] },
  {
    id: "reason",
    name: "Lumen Reason",
    description: "分步骤分析资料",
    capabilities: ["文字", "分析"],
  },
  {
    id: "vision",
    name: "Lumen Vision",
    description: "图文资料演示",
    capabilities: ["文字", "图像"],
  },
];
