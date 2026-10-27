import { useState } from "react";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Textarea } from "@lorelum/lumen-ui/components/textarea";

export default function TextareaLengthLimit() {
  const [value, setValue] = useState("");
  const limit = 120;
  return (
    <Field
      className="w-full max-w-sm"
      validationMode="onChange"
      validate={(text) =>
        typeof text === "string" && text.length > limit
          ? `内容超出 ${text.length - limit} 个字符，请精简后再提交。`
          : null
      }
    >
      <Field.Label>备注</Field.Label>
      <Textarea value={value} onValueChange={setValue} placeholder="填写备注" />
      <Field.Description>
        {value.length} / {limit}
      </Field.Description>
      <Field.Error />
    </Field>
  );
}
