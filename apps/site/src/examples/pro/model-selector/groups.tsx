import { useState } from "react";
import { Cloud, HardDrive } from "lucide-react";
import { ModelSelector, type ModelSelectorModel } from "@lorelum/lumen-ui/pro/model-selector";

const models: ModelSelectorModel[] = [
  {
    id: "workspace/standard",
    name: "Lumen Standard",
    modelId: "lumen-standard",
    provider: { id: "workspace", name: "工作区服务", icon: <Cloud /> },
    keywords: ["团队"],
  },
  {
    id: "workspace/reason",
    name: "Lumen Reason",
    modelId: "lumen-reason",
    provider: { id: "workspace", name: "工作区服务", icon: <Cloud /> },
    disabledReason: "此工作区尚未启用这条模型路线",
  },
  {
    id: "local/standard",
    name: "Lumen Standard",
    modelId: "lumen-standard-local",
    provider: { id: "local", name: "本地服务", icon: <HardDrive /> },
    description: "通过本地服务提供的示例路线",
  },
];
export default function ModelSelectorGroups() {
  const [model, setModel] = useState<ModelSelectorModel | null>(models[0]);
  return <ModelSelector items={models} value={model} onValueChange={setModel} groupByProvider />;
}
