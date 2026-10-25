import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { Field, FieldLabel } from "@lorelum/lumen-ui/components/field";

const variants = [
  { value: "solid", label: "Solid" },
  { value: "glass", label: "Glass" },
  { value: "flat", label: "Flat" },
] as const;

export default function CheckboxVariants() {
  return (
    <div className="flex w-fit max-w-full flex-col gap-3">
      {variants.map(({ value, label }) => (
        <Field key={value} orientation="horizontal">
          <Checkbox id={`checkbox-variant-${value}`} variant={value} defaultChecked />
          <FieldLabel htmlFor={`checkbox-variant-${value}`}>{label}</FieldLabel>
        </Field>
      ))}
    </div>
  );
}
