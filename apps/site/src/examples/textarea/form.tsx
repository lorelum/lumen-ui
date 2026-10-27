import { useState } from "react";
import { Form } from "@lorelum/lumen-ui/components/form";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Textarea } from "@lorelum/lumen-ui/components/textarea";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function TextareaForm() {
  const [saved, setSaved] = useState<string | null>(null);
  return (
    <Form<{ note: string }>
      className="w-full max-w-sm"
      onFormSubmit={(values) => setSaved(values.note)}
      onChange={() => setSaved(null)}
      onReset={() => setSaved(null)}
    >
      <Field name="note">
        <Field.Label>交接备注</Field.Label>
        <Textarea required placeholder="填写需要交接的事项" />
        <Field.Error match="valueMissing">请填写交接备注。</Field.Error>
      </Field>
      <div className="flex gap-3">
        <Button type="submit">保存</Button>
        <Button type="reset" variant="flat">
          重置
        </Button>
      </div>
      {saved && (
        <p role="status" className="whitespace-pre-wrap text-sm text-muted-foreground">
          已保存：{saved}
        </p>
      )}
    </Form>
  );
}
