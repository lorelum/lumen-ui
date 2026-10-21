import { Field, FieldLabel, FieldDescription } from "@lorelum/lumen-ui/components/field";
import { lumenPresets } from "@lorelum/lumen-ui/themes";
import type { LumenModel } from "../view-models/use-lumen";

export function LumenPresetControl({ model }: { model: LumenModel }) {
  return (
    <Field>
      <div className="flex items-center justify-between gap-4">
        <FieldLabel htmlFor="lumen-preset">材质预设</FieldLabel>
        {model.modified && <span className="text-[10px] text-brand-ink">已微调</span>}
      </div>
      <select
        id="lumen-preset"
        className="h-[34px] w-full rounded-lg border border-input bg-card px-2.5 text-xs text-foreground focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
        value={model.preset.id}
        onChange={(event) => {
          const preset = lumenPresets.find((item) => item.id === event.target.value);
          if (preset) model.selectPreset(preset.id);
        }}
      >
        {lumenPresets.map((preset) => (
          <option key={preset.id} value={preset.id}>
            {preset.name}
          </option>
        ))}
      </select>
      <FieldDescription>{model.preset.description}</FieldDescription>
    </Field>
  );
}
