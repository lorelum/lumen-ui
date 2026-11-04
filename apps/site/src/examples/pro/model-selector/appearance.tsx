import { ModelSelector } from "@lorelum/lumen-ui/pro/model-selector";

const models = [
  {
    id: "demo/standard",
    name: "Lumen Standard",
    provider: { id: "demo", name: "示例服务" },
    description: "默认行已包含名称、路线与说明",
  },
];
export default function ModelSelectorAppearance() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ModelSelector items={models} defaultValue={models[0]} />
      <ModelSelector items={models} defaultValue={models[0]}>
        <ModelSelector.Trigger variant="glass" />
        <ModelSelector.Content material="panel" />
      </ModelSelector>
      <ModelSelector items={models} defaultValue={models[0]}>
        <ModelSelector.Trigger variant="flat" />
        <ModelSelector.Content />
      </ModelSelector>
    </div>
  );
}
