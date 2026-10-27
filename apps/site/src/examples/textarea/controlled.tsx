import { useState } from "react";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Textarea } from "@lorelum/lumen-ui/components/textarea";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function TextareaControlled() {
  const [value, setValue] = useState("");
  return (
    <Field className="w-full max-w-sm">
      <Field.Label>草稿</Field.Label>
      <Textarea value={value} onValueChange={setValue} placeholder="写下想法" />
      <Field.Description>已输入 {value.length} 个字符。</Field.Description>
      <Button variant="flat" onClick={() => setValue("")}>
        清空
      </Button>
    </Field>
  );
}
