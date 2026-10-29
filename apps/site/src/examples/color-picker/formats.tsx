import { useState } from "react";
import { ColorPicker, Select, type ColorPickerFormat } from "@lorelum/lumen-ui";

export default function Example() {
  const [format, setFormat] = useState<ColorPickerFormat>("rgb");
  const [value, setValue] = useState("rgb(124, 111, 189)");
  return (
    <div className="grid justify-items-center gap-3">
      <Select
        value={format}
        onValueChange={(next) => {
          if (next) setFormat(next);
        }}
      >
        <Select.Trigger aria-label="输出格式">
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          {(["hex", "rgb", "hsl"] as const).map((item) => (
            <Select.Item key={item} value={item}>
              {item.toUpperCase()}
            </Select.Item>
          ))}
        </Select.Content>
      </Select>
      <ColorPicker value={value} onValueChange={setValue} format={format} aria-label="受控颜色" />
      <output className="text-sm tabular-nums">{value}</output>
    </div>
  );
}
