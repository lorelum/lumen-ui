import { Label } from "@lorelum/lumen-ui/components/label";
import { lumenPresets } from "@lorelum/lumen-ui/themes";

export default function Materials() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {lumenPresets.map((preset) => (
        <Label key={preset.id} material={preset.id}>
          {preset.id.charAt(0).toUpperCase() + preset.id.slice(1)}
        </Label>
      ))}
    </div>
  );
}
