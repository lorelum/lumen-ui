import { Field } from "@lorelum/lumen-ui/components/field";
import { Textarea } from "@lorelum/lumen-ui/components/textarea";

export default function Example() {
  return (
    <Field className="w-full max-w-sm">
      <Field.Label>Read Only</Field.Label>
      <Textarea readOnly defaultValue="已归档的备注，可选中复制。" />
    </Field>
  );
}
