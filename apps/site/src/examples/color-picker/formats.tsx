import { useState } from "react";
import { ColorPicker } from "@lorelum/lumen-ui";

export default function Example() {
  const [value, setValue] = useState("rgb(124, 111, 189)");
  const [committed, setCommitted] = useState(value);
  return (
    <div className="grid justify-items-center gap-3">
      <ColorPicker
        value={value}
        onValueChange={setValue}
        onValueChangeEnd={setCommitted}
        defaultFormat="rgb"
        aria-label="受控颜色"
      />
      <output className="text-sm tabular-nums">已提交：{committed}</output>
    </div>
  );
}
