import { ModelSelector } from "@lorelum/lumen-ui/pro/model-selector";

const models = [
  {
    id: "workspace/standard",
    name: "Lumen Standard",
    modelId: "lumen-standard",
    provider: { id: "workspace", name: "工作区服务" },
  },
  {
    id: "workspace/reason",
    name: "Lumen Reason",
    modelId: "lumen-reason",
    provider: { id: "workspace", name: "工作区服务" },
  },
];
export default function ModelSelectorBasic() {
  return <ModelSelector items={models} defaultValue={models[0]} />;
}
