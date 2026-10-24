import { Select } from "@lorelum/lumen-ui/components/select";

const frameworks = [
  { value: "react", label: "React" },
  { value: "solid", label: "Solid" },
  { value: "vue", label: "Vue" },
];

export default function SelectMultiple() {
  return (
    <Select items={frameworks} multiple defaultValue={["react", "vue"]}>
      <Select.Trigger aria-label="Frameworks">
        <Select.Value placeholder="Choose Frameworks">
          {(values: readonly string[]) =>
            values.length === 0 ? "Choose Frameworks" : values.length + " Selected"
          }
        </Select.Value>
      </Select.Trigger>
      <Select.Content>
        <Select.Group>
          {frameworks.map((framework) => (
            <Select.Item key={framework.value} value={framework.value}>
              {framework.label}
            </Select.Item>
          ))}
        </Select.Group>
      </Select.Content>
    </Select>
  );
}
