import type { ModelSelectorModel } from "@lorelum/lumen-ui/pro/model-selector";
export interface DemoModel extends ModelSelectorModel {
  reasoning?: { options: { value: string; label: string }[]; defaultValue: string };
}
export const agentModels: DemoModel[] = [
  {
    id: "lumen/reason",
    name: "Lumen Reason",
    modelId: "lumen-reason",
    provider: { id: "demo", name: "演示提供方" },
    description: "长任务与代码分析",
    reasoning: {
      options: [
        { value: "standard", label: "标准" },
        { value: "deep", label: "深入" },
      ],
      defaultValue: "standard",
    },
  },
  {
    id: "lumen/quick",
    name: "Lumen Quick",
    modelId: "lumen-quick",
    provider: { id: "demo", name: "演示提供方" },
    description: "快速整理与问答",
  },
  {
    id: "local/reason",
    name: "Local Reason",
    modelId: "local-reason",
    provider: { id: "local", name: "本地演示" },
    description: "独立的本地模型选项",
    reasoning: {
      options: [
        { value: "brief", label: "简短" },
        { value: "deep", label: "深入" },
      ],
      defaultValue: "brief",
    },
  },
];
export type DemoPermission = "ask" | "workspace";
export interface DemoSettings {
  model: DemoModel;
  reasoning?: string;
  permission: DemoPermission;
}
export const initialSettings: DemoSettings = {
  model: agentModels[0],
  reasoning: agentModels[0].reasoning?.defaultValue,
  permission: "ask",
};
export function selectDemoModel(settings: DemoSettings, model: DemoModel): DemoSettings {
  return {
    ...settings,
    model,
    reasoning: model.reasoning?.options.some((option) => option.value === settings.reasoning)
      ? settings.reasoning
      : model.reasoning?.defaultValue,
  };
}
