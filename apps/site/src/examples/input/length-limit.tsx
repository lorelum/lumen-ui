import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";

export default function InputLengthLimit() {
  const [value, setValue] = useState("");
  return (
    <Field
      className="w-full max-w-sm"
      validationMode="onChange"
      validate={(text) =>
        typeof text === "string" && text.length > 32 ? "项目名称不能超过 32 个字符。" : null
      }
    >
      <Field.Label>项目名称</Field.Label>
      <Input value={value} onValueChange={setValue} placeholder="输入项目名称" />
      <Field.Description>{value.length} / 32</Field.Description>
      <Field.Error />
      <Button type="button" variant="flat" className="self-start" onClick={() => setValue("")}>
        清空
      </Button>
    </Field>
  );
}
