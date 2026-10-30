import { ColorPicker } from "@lorelum/lumen-ui";

export default function Example() {
  return (
    <ColorPicker defaultValue="#7259e8" alpha aria-label="屏幕取色">
      <ColorPicker.Area />
      <ColorPicker.Sliders />
      <ColorPicker.Fields />
      <ColorPicker.EyeDropper />
    </ColorPicker>
  );
}
