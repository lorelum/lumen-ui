import { useState } from "react";
import { Input } from "@lorelum/lumen-ui";
import { Field, FieldLabel, FieldDescription } from "@lorelum/lumen-ui/components/field";

export default function Controlled() {
  const [name, setName] = useState("");
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="input-controlled">项目名称</FieldLabel>
      <Input
        id="input-controlled"
        value={name}
        onValueChange={setName}
        maxLength={32}
        placeholder="输入项目名称"
      />
      <FieldDescription>{name.length} / 32</FieldDescription>
    </Field>
  );
}
