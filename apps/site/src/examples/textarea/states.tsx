import { Field } from "@lorelum/lumen-ui/components/field";
import { Textarea } from "@lorelum/lumen-ui/components/textarea";

export default function TextareaStates() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <Field disabled>
        <Field.Label>Disabled</Field.Label>
        <Textarea defaultValue="此备注暂不可编辑。" />
      </Field>
      <Field>
        <Field.Label>Read only</Field.Label>
        <Textarea readOnly defaultValue="已归档的备注，可选中复制。" />
      </Field>
    </div>
  );
}
