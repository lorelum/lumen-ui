import { useState } from "react";
import { ModelSelector } from "@lorelum/lumen-ui/pro/model-selector";

const models = ["Lumen Standard", "Lumen Reason", "Lumen Vision"];
export default function ModelSelectorBasic() {
  const [model, setModel] = useState<string | null>(models[0]);
  return (
    <div className="space-y-3">
      <ModelSelector items={models} value={model} onValueChange={setModel}>
        <ModelSelector.Trigger>{model ?? "选择模型"}</ModelSelector.Trigger>
        <ModelSelector.Content>
          <ModelSelector.Search />
          <ModelSelector.Empty />
          <ModelSelector.List>
            {(item: string) => (
              <ModelSelector.Item key={item} value={item}>
                {item}
              </ModelSelector.Item>
            )}
          </ModelSelector.List>
        </ModelSelector.Content>
      </ModelSelector>
      <p role="status" className="text-sm text-muted-foreground">
        已选：{model ?? "无"}。这些是本地演示模型。
      </p>
    </div>
  );
}
