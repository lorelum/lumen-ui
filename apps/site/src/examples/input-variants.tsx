import { Input } from "@lorelum/lumen-ui";
import { Field, FieldGroup, FieldLabel } from "@lorelum/lumen-ui/components/field";

export default function Variants() {
  return (
    <FieldGroup className="max-w-sm">
      <Field>
        <FieldLabel htmlFor="input-glass">Glass</FieldLabel>
        <Input id="input-glass" variant="glass" placeholder="Glass" />
      </Field>
      <Field>
        <FieldLabel htmlFor="input-flat">Flat</FieldLabel>
        <Input id="input-flat" variant="flat" placeholder="Flat" />
      </Field>
    </FieldGroup>
  );
}
