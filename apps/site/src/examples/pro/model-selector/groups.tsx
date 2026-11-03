import { useState } from "react";
import { Badge } from "@lorelum/lumen-ui/components/badge";
import { ModelSelector } from "@lorelum/lumen-ui/pro/model-selector";

type Model = {
  id: string;
  name: string;
  description: string;
  capabilities: string[];
  disabled?: boolean;
};
type Group = { label: string; items: Model[] };
const groups: Group[] = [
  {
    label: "日常协作",
    items: [
      {
        id: "standard",
        name: "Lumen Standard",
        description: "快速整理文字与日常问答",
        capabilities: ["文字"],
      },
      {
        id: "vision",
        name: "Lumen Vision",
        description: "阅读图片与文字资料",
        capabilities: ["文字", "图像"],
      },
    ],
  },
  {
    label: "深入分析",
    items: [
      {
        id: "reason",
        name: "Lumen Reason",
        description: "分步骤处理复杂问题",
        capabilities: ["文字", "分析"],
      },
      {
        id: "team",
        name: "Lumen Team",
        description: "此工作区未启用",
        capabilities: ["分析"],
        disabled: true,
      },
    ],
  },
];
export default function ModelSelectorGroups() {
  const [model, setModel] = useState<Model | null>(groups[0].items[0]);
  return (
    <ModelSelector
      items={groups}
      value={model}
      onValueChange={setModel}
      itemToStringLabel={(item) => item.name}
      filter={(item, query) =>
        `${item.name} ${item.description} ${item.capabilities.join(" ")}`
          .toLowerCase()
          .includes(query.toLowerCase())
      }
    >
      <ModelSelector.Trigger>{model?.name ?? "选择模型"}</ModelSelector.Trigger>
      <ModelSelector.Content>
        <ModelSelector.Search placeholder="搜索名称或能力…" />
        <ModelSelector.Empty />
        <ModelSelector.List>
          {(group: Group) => (
            <ModelSelector.Group key={group.label} items={group.items}>
              <ModelSelector.GroupLabel>{group.label}</ModelSelector.GroupLabel>
              <ModelSelector.Collection>
                {(item: Model) => (
                  <ModelSelector.Item key={item.id} value={item} disabled={item.disabled}>
                    <span className="flex min-w-0 flex-col gap-1">
                      <span>{item.name}</span>
                      <span className="text-xs text-muted-foreground">{item.description}</span>
                      <span className="flex flex-wrap gap-1">
                        {item.capabilities.map((capability) => (
                          <Badge key={capability} size="sm">
                            {capability}
                          </Badge>
                        ))}
                      </span>
                    </span>
                  </ModelSelector.Item>
                )}
              </ModelSelector.Collection>
            </ModelSelector.Group>
          )}
        </ModelSelector.List>
      </ModelSelector.Content>
    </ModelSelector>
  );
}
