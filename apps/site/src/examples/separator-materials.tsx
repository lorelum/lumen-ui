import { Separator } from "@lorelum/lumen-ui/components/separator";
import { lumenPresets } from "@lorelum/lumen-ui/themes";

export default function Materials() {
  return (
    <div className="grid w-full gap-6 sm:grid-cols-2">
      {lumenPresets.map((preset) => (
        <div key={preset.id} className="flex flex-col gap-3">
          <span>{preset.id.charAt(0).toUpperCase() + preset.id.slice(1)}</span>
          <Separator material={preset.id} className="data-horizontal:h-2" />
        </div>
      ))}
    </div>
  );
}
