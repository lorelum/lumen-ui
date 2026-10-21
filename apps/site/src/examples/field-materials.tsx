import { Field, FieldLabel } from "@lorelum/lumen-ui/components/field";
import { lumenPresets } from "@lorelum/lumen-ui/themes";

export default function Materials() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      {lumenPresets.map((preset) => (
        <Field key={preset.id} material={preset.id}>
          <FieldLabel>{preset.id.charAt(0).toUpperCase() + preset.id.slice(1)}</FieldLabel>
        </Field>
      ))}
    </div>
  );
}
