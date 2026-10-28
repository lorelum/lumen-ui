import { Combobox } from "@lorelum/lumen-ui/components/combobox";

type Model = { value: string; label: string; description: string; disabled?: boolean };
type Group = { label: string; items: Model[] };
const groups: Group[] = [
  {
    label: "日常工作",
    items: [
      { value: "swift", label: "Swift", description: "快速处理日常问答" },
      { value: "studio", label: "Studio", description: "文字与视觉协作" },
    ],
  },
  {
    label: "深度分析",
    items: [
      { value: "reason", label: "Reason", description: "复杂问题与工程分析" },
      { value: "research", label: "Research", description: "团队尚未启用", disabled: true },
    ],
  },
];
export default function Example() {
  return (
    <div className="w-full max-w-sm">
      <Combobox items={groups} itemToStringLabel={(model: Model) => model.label}>
        <Combobox.Control>
          <Combobox.Input aria-label="选择模型" placeholder="搜索模型…" />
          <Combobox.Clear />
          <Combobox.Trigger />
        </Combobox.Control>
        <Combobox.Content>
          <Combobox.Empty />
          <Combobox.List>
            {(group: Group) => (
              <Combobox.Group key={group.label} items={group.items}>
                <Combobox.GroupLabel>{group.label}</Combobox.GroupLabel>
                <Combobox.Collection>
                  {(model: Model) => (
                    <Combobox.Item key={model.value} value={model} disabled={model.disabled}>
                      <span className="flex flex-col gap-0.5">
                        <span>{model.label}</span>
                        <span className="text-xs text-muted-foreground">{model.description}</span>
                      </span>
                    </Combobox.Item>
                  )}
                </Combobox.Collection>
              </Combobox.Group>
            )}
          </Combobox.List>
        </Combobox.Content>
      </Combobox>
    </div>
  );
}
