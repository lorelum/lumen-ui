import { Input } from "@lorelum/lumen-ui";
import { Field, FieldGroup, FieldLabel } from "@lorelum/lumen-ui/components/field";

export default function Focus() {
  return (
    <FieldGroup className="w-full max-w-md gap-7">
      <Field>
        <FieldLabel htmlFor="focus-glass">Glass</FieldLabel>
        <Input id="focus-glass" placeholder="输入内容…" />
      </Field>
      <Field>
        <FieldLabel htmlFor="focus-flat">Flat</FieldLabel>
        <Input id="focus-flat" variant="flat" placeholder="输入内容…" />
      </Field>
    </FieldGroup>
  );
}
