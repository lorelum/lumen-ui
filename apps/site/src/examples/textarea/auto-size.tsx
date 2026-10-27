import { Field } from "@lorelum/lumen-ui/components/field";
import { Textarea } from "@lorelum/lumen-ui/components/textarea";

export default function TextareaAutoSize() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <Field>
        <Field.Label>自动高度</Field.Label>
        <Textarea
          rows={2}
          style={{ maxHeight: "12rem" }}
          defaultValue={Array.from({ length: 12 }, (_, index) => `第 ${index + 1} 行备注`).join(
            "\n",
          )}
        />
        <Field.Description>删除内容可收缩，超过 12rem 后内部滚动。</Field.Description>
      </Field>
      <Field>
        <Field.Label>手动调整</Field.Label>
        <Textarea autoSize={false} rows={4} placeholder="拖动右下角调整高度" />
      </Field>
    </div>
  );
}
