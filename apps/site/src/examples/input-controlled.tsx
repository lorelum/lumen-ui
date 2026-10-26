import { useState } from "react";
import { Input } from "@lorelum/lumen-ui";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function Controlled() {
  const [name, setName] = useState("");
  return (
    <Field className="max-w-sm">
      <Field.Label htmlFor="input-controlled">项目名称</Field.Label>
      <Input
        id="input-controlled"
        value={name}
        onValueChange={setName}
        maxLength={32}
        placeholder="输入项目名称"
      />
      <Field.Description>{name.length} / 32</Field.Description>
    </Field>
  );
}
