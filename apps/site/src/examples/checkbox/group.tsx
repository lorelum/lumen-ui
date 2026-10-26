import { useState } from "react";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { Field } from "@lorelum/lumen-ui/components/field";

const options = [
  { value: "email", label: "邮件通知" },
  { value: "weekly", label: "每周摘要" },
  { value: "security", label: "安全提醒" },
] as const;
const allValues = options.map(({ value }) => value);

export default function CheckboxGroupExample() {
  const [selected, setSelected] = useState<string[]>(["email"]);
  const selectedLabels = options
    .filter(({ value }) => selected.includes(value))
    .map(({ label }) => label)
    .join("、");

  return (
    <Checkbox.Group
      allValues={allValues}
      value={selected}
      onValueChange={setSelected}
      aria-label="通知设置"
      className="flex w-md max-w-full flex-col gap-3"
    >
      <Field orientation="horizontal">
        <Checkbox id="checkbox-group-parent" parent />
        <Field.Label htmlFor="checkbox-group-parent">所有通知</Field.Label>
      </Field>
      {options.map(({ value, label }) => (
        <Field key={value} orientation="horizontal">
          <Checkbox id={`checkbox-group-${value}`} value={value} />
          <Field.Label htmlFor={`checkbox-group-${value}`}>{label}</Field.Label>
        </Field>
      ))}
      <output className="text-sm text-muted-foreground">已选：{selectedLabels || "无"}</output>
    </Checkbox.Group>
  );
}
