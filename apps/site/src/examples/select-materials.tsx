import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "@lorelum/lumen-ui/components/select";
import { lumenPresets } from "@lorelum/lumen-ui/themes";

export default function Materials() {
  return (
    <div className="flex flex-wrap gap-4">
      {lumenPresets.map((preset) => (
        <Select
          key={preset.id}
          defaultValue="preview"
          items={[
            { value: "preview", label: preset.id.charAt(0).toUpperCase() + preset.id.slice(1) },
            { value: "details", label: "Details" },
          ]}
        >
          <SelectTrigger material={preset.id} aria-label={preset.id}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent material={preset.id} alignItemWithTrigger={false}>
            <SelectGroup>
              <SelectItem value="preview">
                {preset.id.charAt(0).toUpperCase() + preset.id.slice(1)}
              </SelectItem>
              <SelectItem value="details">Details</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      ))}
    </div>
  );
}
