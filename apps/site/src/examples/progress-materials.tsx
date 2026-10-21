import { Progress, ProgressLabel, ProgressValue } from "@lorelum/lumen-ui/components/progress";
import { lumenPresets } from "@lorelum/lumen-ui/themes";

export default function Materials() {
  return (
    <div className="grid w-full gap-6 sm:grid-cols-2">
      {lumenPresets.map((preset) => (
        <Progress key={preset.id} material={preset.id} value={60}>
          <ProgressLabel>{preset.id.charAt(0).toUpperCase() + preset.id.slice(1)}</ProgressLabel>
          <ProgressValue />
        </Progress>
      ))}
    </div>
  );
}
