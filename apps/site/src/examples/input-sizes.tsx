import { Input } from "@lorelum/lumen-ui";
import { Field, FieldGroup, FieldLabel } from "@lorelum/lumen-ui/components/field";

export default function Sizes() {
  return (
    <FieldGroup className="max-w-sm">
      <Field>
        <FieldLabel htmlFor="input-small">Small</FieldLabel>
        <Input id="input-small" size="sm" placeholder="Small" />
      </Field>
      <Field>
        <FieldLabel htmlFor="input-medium">Default</FieldLabel>
        <Input id="input-medium" placeholder="Default" />
      </Field>
      <Field>
        <FieldLabel htmlFor="input-large">Large</FieldLabel>
        <Input id="input-large" size="lg" placeholder="Large" />
      </Field>
    </FieldGroup>
  );
}
