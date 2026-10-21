import { Input } from "@lorelum/lumen-ui/components/input";
import { lumenPresets } from "@lorelum/lumen-ui/themes";

export default function Materials() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      {lumenPresets.map((preset) => (
        <Input
          key={preset.id}
          material={preset.id}
          aria-label={preset.id}
          defaultValue={preset.id.charAt(0).toUpperCase() + preset.id.slice(1)}
        />
      ))}
    </div>
  );
}
