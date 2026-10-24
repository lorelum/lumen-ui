import { Select } from "@lorelum/lumen-ui/components/select";

const options = [
  { value: "overview", label: "Overview" },
  { value: "documentation", label: "Documentation" },
  { value: "components", label: "Components" },
  { value: "examples", label: "Examples" },
  { value: "installation", label: "Installation" },
  { value: "themes", label: "Themes" },
  { value: "tokens", label: "Tokens" },
  { value: "materials", label: "Materials" },
  { value: "colors", label: "Colors" },
  { value: "motion", label: "Motion" },
];

export default function SelectGroups() {
  return (
    <Select items={options} defaultValue="documentation">
      <Select.Trigger aria-label="Documentation section">
        <Select.Value />
      </Select.Trigger>
      <Select.Content>
        <Select.Group>
          <Select.Label>Documentation</Select.Label>
          <Select.Item value="overview">Overview</Select.Item>
          <Select.Item value="documentation">Documentation</Select.Item>
          <Select.Item value="components">Components</Select.Item>
          <Select.Item value="examples">Examples</Select.Item>
          <Select.Item value="installation">Installation</Select.Item>
        </Select.Group>
        <Select.Separator />
        <Select.Group>
          <Select.Label>Appearance</Select.Label>
          <Select.Item value="themes">Themes</Select.Item>
          <Select.Item value="tokens">Tokens</Select.Item>
          <Select.Item value="materials">Materials</Select.Item>
          <Select.Item value="colors">Colors</Select.Item>
          <Select.Item value="motion">Motion</Select.Item>
        </Select.Group>
      </Select.Content>
    </Select>
  );
}
