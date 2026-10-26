import { Input } from "@lorelum/lumen-ui";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function Focus() {
  return (
    <Field.Group className="w-full max-w-md gap-7">
      <Field>
        <Field.Label htmlFor="focus-glass">Glass</Field.Label>
        <Input id="focus-glass" placeholder="输入内容…" />
      </Field>
      <Field>
        <Field.Label htmlFor="focus-flat">Flat</Field.Label>
        <Input id="focus-flat" variant="flat" placeholder="输入内容…" />
      </Field>
    </Field.Group>
  );
}
