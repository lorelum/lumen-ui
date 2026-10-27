import { Field } from "@lorelum/lumen-ui/components/field";
import { Textarea } from "@lorelum/lumen-ui/components/textarea";

export default function TextareaBasic() {
  return (
    <Field className="w-full max-w-sm">
      <Field.Label>备注</Field.Label>
      <Textarea placeholder="补充需要说明的信息" />
    </Field>
  );
}
