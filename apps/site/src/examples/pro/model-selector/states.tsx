import { useState } from "react";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { ModelSelector } from "@lorelum/lumen-ui/pro/model-selector";

const models = ["Lumen Standard", "Lumen Reason"];
export default function ModelSelectorStates() {
  const [disabled, setDisabled] = useState(false);
  return (
    <div className="space-y-3">
      <label className="flex items-center gap-2 text-sm">
        <Checkbox checked={disabled} onCheckedChange={(checked) => setDisabled(checked === true)} />
        禁用模型选择
      </label>
      <ModelSelector items={models} defaultValue={models[0]} disabled={disabled}>
        <ModelSelector.Trigger>
          <ModelSelector.Value />
        </ModelSelector.Trigger>
        <ModelSelector.Content>
          <ModelSelector.Search />
          <ModelSelector.Empty>没有匹配结果，请缩短关键词。</ModelSelector.Empty>
          <ModelSelector.List>
            {(model: string) => (
              <ModelSelector.Item key={model} value={model}>
                {model}
              </ModelSelector.Item>
            )}
          </ModelSelector.List>
        </ModelSelector.Content>
      </ModelSelector>
    </div>
  );
}
