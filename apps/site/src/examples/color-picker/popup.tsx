import { useState } from "react";
import { Button, ColorPicker, Popup } from "@lorelum/lumen-ui";

export default function Example() {
  const [value, setValue] = useState("#7c6fbd");
  return (
    <Popup>
      <Popup.Trigger render={<Button variant="glass" color="default" />}>选择颜色</Popup.Trigger>
      <Popup.Content aria-label="选择颜色">
        <ColorPicker value={value} onValueChange={setValue} material="clear" />
      </Popup.Content>
    </Popup>
  );
}
