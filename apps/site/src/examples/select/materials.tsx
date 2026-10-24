import { Select } from "@lorelum/lumen-ui/components/select";

const items = [
  { value: "one", label: "One" },
  { value: "two", label: "Two" },
];

export default function SelectMaterials() {
  return (
    <div className="flex flex-wrap items-start gap-8">
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium">Clear Trigger</span>
        <Select items={items} defaultValue="one">
          <Select.Trigger className="w-40" material="clear" aria-label="Clear trigger">
            <Select.Value />
          </Select.Trigger>
          <Select.Content material="panel">
            <Select.Group>
              {items.map((item) => (
                <Select.Item key={item.value} value={item.value}>
                  {item.label}
                </Select.Item>
              ))}
            </Select.Group>
          </Select.Content>
        </Select>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium">Smoked Content</span>
        <Select items={items} defaultValue="two">
          <Select.Trigger className="w-40" aria-label="Smoked content">
            <Select.Value />
          </Select.Trigger>
          <Select.Content material="smoked">
            <Select.Group>
              {items.map((item) => (
                <Select.Item key={item.value} value={item.value}>
                  {item.label}
                </Select.Item>
              ))}
            </Select.Group>
          </Select.Content>
        </Select>
      </div>
    </div>
  );
}
