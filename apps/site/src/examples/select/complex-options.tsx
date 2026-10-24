import { BookOpen, Boxes, Palette } from "lucide-react";
import { Select } from "@lorelum/lumen-ui/components/select";

const sections = [
  { value: "components", label: "Components" },
  { value: "packages", label: "Packages" },
  { value: "themes", label: "Themes" },
];

export default function SelectComplexOptions() {
  return (
    <Select items={sections} defaultValue="components">
      <Select.Trigger aria-label="Documentation section">
        <Select.Value />
      </Select.Trigger>
      <Select.Content>
        <Select.Group>
          <Select.Label>Documentation</Select.Label>
          <Select.Item value="components" label="Components">
            <BookOpen data-icon="inline-start" />
            <span className="flex min-w-0 flex-col items-start gap-0.5">
              <span>Components</span>
              <span className="text-xs text-muted-foreground">Ready-to-use UI</span>
            </span>
          </Select.Item>
          <Select.Item value="packages" label="Packages">
            <Boxes data-icon="inline-start" />
            <span className="flex min-w-0 flex-col items-start gap-0.5">
              <span>Packages</span>
              <span className="text-xs text-muted-foreground">Installable modules</span>
            </span>
          </Select.Item>
          <Select.Item value="themes" label="Themes">
            <Palette data-icon="inline-start" />
            <span className="flex min-w-0 flex-col items-start gap-0.5">
              <span>Themes</span>
              <span className="text-xs text-muted-foreground">Colors and materials</span>
            </span>
          </Select.Item>
        </Select.Group>
      </Select.Content>
    </Select>
  );
}
