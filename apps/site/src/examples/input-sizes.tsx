import { Input } from "@lorelum/lumen-ui";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function Sizes() {
  return (
    <Field.Group className="max-w-sm">
      <Field>
        <Field.Label htmlFor="input-small">Small</Field.Label>
        <Input id="input-small" size="sm" placeholder="Small" />
      </Field>
      <Field>
        <Field.Label htmlFor="input-medium">Default</Field.Label>
        <Input id="input-medium" placeholder="Default" />
      </Field>
      <Field>
        <Field.Label htmlFor="input-large">Large</Field.Label>
        <Input id="input-large" size="lg" placeholder="Large" />
      </Field>
    </Field.Group>
  );
}
