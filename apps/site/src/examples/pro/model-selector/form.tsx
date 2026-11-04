import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { ModelSelector } from "@lorelum/lumen-ui/pro/model-selector";

const models = [
  {
    id: "workspace/standard",
    name: "Lumen Standard",
    provider: { id: "workspace", name: "工作区服务" },
  },
  { id: "local/standard", name: "Lumen Standard", provider: { id: "local", name: "本地服务" } },
];
export default function ModelSelectorForm() {
  const [result, setResult] = useState("");
  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        setResult(String(new FormData(event.currentTarget).get("model") ?? ""));
      }}
    >
      <ModelSelector items={models} name="model" defaultValue={models[0]} />
      <Button type="submit" size="sm">
        读取选择
      </Button>
      {result && (
        <p role="status" className="text-sm text-muted-foreground">
          模型路线：{result}
        </p>
      )}
    </form>
  );
}
