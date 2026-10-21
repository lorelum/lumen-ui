import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { Field, FieldLabel } from "@lorelum/lumen-ui/components/field";
import { lumenPresets } from "@lorelum/lumen-ui/themes";

export default function Materials() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {lumenPresets.map((preset) => (
        <Field key={preset.id} orientation="horizontal">
          <Checkbox id={`material-checkbox-${preset.id}`} material={preset.id} defaultChecked />
          <FieldLabel htmlFor={`material-checkbox-${preset.id}`}>
            {preset.id.charAt(0).toUpperCase() + preset.id.slice(1)}
          </FieldLabel>
        </Field>
      ))}
    </div>
  );
}
