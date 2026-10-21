import { Avatar, AvatarFallback } from "@lorelum/lumen-ui/components/avatar";
import { lumenPresets } from "@lorelum/lumen-ui/themes";

export default function Materials() {
  return (
    <div className="flex flex-wrap gap-6">
      {lumenPresets.map((preset) => (
        <div key={preset.id} className="flex flex-col items-center gap-2">
          <Avatar material={preset.id}>
            <AvatarFallback>{preset.id.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <span>{preset.id.charAt(0).toUpperCase() + preset.id.slice(1)}</span>
        </div>
      ))}
    </div>
  );
}
