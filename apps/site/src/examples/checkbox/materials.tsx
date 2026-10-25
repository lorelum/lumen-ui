import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { Field, FieldLabel } from "@lorelum/lumen-ui/components/field";

const materials = ["balanced", "clear", "smoked"] as const;

export default function CheckboxMaterials() {
  return (
    <div className="flex w-fit max-w-full flex-col gap-3">
      {materials.map((material) => (
        <Field key={material} orientation="horizontal">
          <Checkbox id={`checkbox-material-${material}`} material={material} defaultChecked />
          <FieldLabel htmlFor={`checkbox-material-${material}`}>
            {material[0].toUpperCase() + material.slice(1)}
          </FieldLabel>
        </Field>
      ))}
    </div>
  );
}
