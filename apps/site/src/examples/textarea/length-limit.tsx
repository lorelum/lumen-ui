import { useState } from "react";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Textarea } from "@lorelum/lumen-ui/components/textarea";

export default function TextareaLengthLimit() {
  const [value, setValue] = useState("");
  return (
    <Field className="w-full max-w-sm">
      <Field.Label>备注</Field.Label>
      <Textarea
        value={value}
        onValueChange={setValue}
        maxLength={120}
        placeholder="填写备注（上限 120）"
      />
      <Field.Description>{value.length} / 120</Field.Description>
    </Field>
  );
}
