import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { ModelSelector, type ModelSelectorModel } from "@lorelum/lumen-ui/pro/model-selector";

type Model = ModelSelectorModel & { location: string };
const models: Model[] = [
  {
    id: "local/standard",
    name: "Lumen Standard",
    modelId: "lumen-standard",
    provider: { id: "local", name: "本地服务" },
    location: "开发工作区",
  },
  {
    id: "team/standard",
    name: "Lumen Standard",
    modelId: "lumen-standard",
    provider: { id: "team", name: "团队服务" },
    location: "共享工作区",
  },
];
export default function ModelSelectorCustom() {
  const [localOnly, setLocalOnly] = useState(false);
  return (
    <ModelSelector items={localOnly ? models.slice(0, 1) : models} defaultValue={models[0]}>
      <ModelSelector.Trigger />
      <ModelSelector.Content>
        <ModelSelector.Header>
          <span>可用路线</span>
          <Button
            variant="clear"
            color="default"
            size="sm"
            onClick={() => setLocalOnly((value) => !value)}
          >
            {localOnly ? "显示全部" : "只看本地"}
          </Button>
        </ModelSelector.Header>
        <ModelSelector.Search />
        <ModelSelector.Empty />
        <ModelSelector.List<Model>>
          {(model) => (
            <ModelSelector.Item key={model.id} model={model}>
              <span className="flex min-w-0 flex-col gap-0.5">
                <span>{model.name}</span>
                <span className="text-xs text-muted-foreground">
                  {model.provider.name} · {model.location}
                </span>
              </span>
            </ModelSelector.Item>
          )}
        </ModelSelector.List>
        <ModelSelector.Footer>选择路线不会改变推理档位或工作区权限。</ModelSelector.Footer>
      </ModelSelector.Content>
    </ModelSelector>
  );
}
