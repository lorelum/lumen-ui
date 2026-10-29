import { useState } from "react";
import { ColorPicker } from "@lorelum/lumen-ui";

export default function Example() {
  const [value, setValue] = useState("#7c6fbd80");
  return (
    <div className="grid justify-items-center gap-3">
      <ColorPicker value={value} onValueChange={setValue} alpha aria-label="带透明度的颜色" />
      <output className="text-sm tabular-nums">{value}</output>
    </div>
  );
}
