import { Field } from "@lorelum/lumen-ui/components/field";
import { Textarea } from "@lorelum/lumen-ui/components/textarea";

export default function TextareaFocus() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <Field>
        <Field.Label>材质焦点</Field.Label>
        <Textarea placeholder="点击或按 Tab 聚焦" />
      </Field>
      <Field>
        <Field.Label>基础焦点</Field.Label>
        <Textarea focusEffect={false} placeholder="按 Tab 查看键盘焦点" />
      </Field>
    </div>
  );
}
