import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { Field, FieldLabel } from "@lorelum/lumen-ui/components/field";

const colors = [
  { value: "primary", label: "Primary" },
  { value: "success", label: "Success" },
  { value: "danger", label: "Danger" },
  { value: "var(--chart-3)", label: "CSS Variable" },
] as const;

export default function CheckboxColors() {
  return (
    <div className="flex w-fit max-w-full flex-col gap-3">
      {colors.map(({ value, label }) => (
        <Field key={value} orientation="horizontal">
          <Checkbox
            id={`checkbox-color-${label.toLowerCase().replaceAll(" ", "-")}`}
            color={value}
            defaultChecked
          />
          <FieldLabel htmlFor={`checkbox-color-${label.toLowerCase().replaceAll(" ", "-")}`}>
            {label}
          </FieldLabel>
        </Field>
      ))}
    </div>
  );
}
