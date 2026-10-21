import { Button } from "@lorelum/lumen-ui/components/button";
import { lumenPresets } from "@lorelum/lumen-ui/themes";

export default function Materials() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {lumenPresets.map((preset) => (
        <Button key={preset.id} material={preset.id}>
          {preset.id.charAt(0).toUpperCase() + preset.id.slice(1)}
        </Button>
      ))}
    </div>
  );
}
