import { useState } from "react";
import { Button, ColorPicker, Popup } from "@lorelum/lumen-ui";

export default function Example() {
  const [value, setValue] = useState("#7c6fbd");
  return (
    <Popup>
      <Popup.Trigger render={<Button variant="glass" color="default" />}>
        <ColorPicker.Swatch value={value} className="size-5 rounded-sm" />
        {value.toUpperCase()}
      </Popup.Trigger>
      <Popup.Content aria-label="选择颜色">
        <ColorPicker value={value} onValueChange={setValue} variant="plain" />
      </Popup.Content>
    </Popup>
  );
}
