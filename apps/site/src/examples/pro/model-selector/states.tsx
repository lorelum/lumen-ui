import { useState } from "react";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { ModelSelector } from "@lorelum/lumen-ui/pro/model-selector";

const models = [
  { id: "demo/standard", name: "Lumen Standard", provider: { id: "demo", name: "示例服务" } },
  { id: "demo/reason", name: "Lumen Reason", provider: { id: "demo", name: "示例服务" } },
];
export default function ModelSelectorStates() {
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [removed, setRemoved] = useState(false);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        <label className="flex items-center gap-2 text-sm">
          <Checkbox checked={disabled} onCheckedChange={setDisabled} />
          Disabled
        </label>
        <label className="flex items-center gap-2 text-sm">
          <Checkbox checked={readOnly} onCheckedChange={setReadOnly} />
          Read Only
        </label>
        <label className="flex items-center gap-2 text-sm">
          <Checkbox checked={removed} onCheckedChange={setRemoved} />
          移除默认路线
        </label>
      </div>
      <ModelSelector
        items={removed ? models.slice(1) : models}
        defaultValue={models[0]}
        disabled={disabled}
        readOnly={readOnly}
      />
    </div>
  );
}
