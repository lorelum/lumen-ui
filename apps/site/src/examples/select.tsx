import { useState } from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "@lorelum/lumen-ui/components/select";
import { Field, FieldLabel, FieldDescription } from "@lorelum/lumen-ui/components/field";
const items = [
  { value: "active", label: "进行中" },
  { value: "review", label: "待评审" },
  { value: "completed", label: "已完成" },
];
export default function SelectExample({
  portalContainer,
}: {
  portalContainer?: HTMLElement | null;
}) {
  const [status, setStatus] = useState("active");
  return (
    <Field className="max-w-xs">
      <FieldLabel>项目状态</FieldLabel>
      <Select
        items={items}
        value={status}
        onValueChange={(value) => {
          if (value) setStatus(value);
        }}
      >
        <SelectTrigger aria-label="项目状态" className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent portalContainer={portalContainer} alignItemWithTrigger={false}>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <FieldDescription>当前值：{status}</FieldDescription>
    </Field>
  );
}
