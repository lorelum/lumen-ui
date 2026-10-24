import { Select } from "@lorelum/lumen-ui/components/select";

const items = [
  { value: "draft", label: "Draft" },
  { value: "review", label: "In Review" },
  { value: "published", label: "Published" },
];

export default function SelectDisabledReadonly() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col items-start gap-2">
        <span className="text-sm font-medium">Disabled</span>
        <Select items={items} defaultValue="draft" disabled>
          <Select.Trigger aria-label="Disabled">
            <Select.Value />
          </Select.Trigger>
          <Select.Content>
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
      <div className="flex flex-col items-start gap-2">
        <span className="text-sm font-medium">Read Only</span>
        <Select items={items} defaultValue="review" readOnly>
          <Select.Trigger aria-label="Read Only">
            <Select.Value />
          </Select.Trigger>
          <Select.Content>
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
      <div className="flex flex-col items-start gap-2">
        <span className="text-sm font-medium">Disabled Option</span>
        <Select items={items} defaultValue="published">
          <Select.Trigger aria-label="Disabled Option">
            <Select.Value />
          </Select.Trigger>
          <Select.Content>
            <Select.Group>
              <Select.Item value="draft">Draft</Select.Item>
              <Select.Item value="review" disabled>
                In Review (Disabled)
              </Select.Item>
              <Select.Item value="published">Published</Select.Item>
            </Select.Group>
          </Select.Content>
        </Select>
      </div>
    </div>
  );
}
