import { Field } from "@lorelum/lumen-ui/components/field";
import { Textarea } from "@lorelum/lumen-ui/components/textarea";

export default function Example() {
  return (
    <Field className="w-full max-w-sm">
      <Field.Label>Disabled</Field.Label>
      <Textarea disabled defaultValue="此备注暂不可编辑。" />
    </Field>
  );
}
