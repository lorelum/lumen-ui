import { Input } from "@lorelum/lumen-ui";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function Variants() {
  return (
    <Field.Group className="max-w-sm">
      <Field>
        <Field.Label htmlFor="input-glass">Glass</Field.Label>
        <Input id="input-glass" variant="glass" placeholder="Glass" />
      </Field>
      <Field>
        <Field.Label htmlFor="input-flat">Flat</Field.Label>
        <Input id="input-flat" variant="flat" placeholder="Flat" />
      </Field>
    </Field.Group>
  );
}
