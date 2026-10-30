import { ColorPicker } from "@lorelum/lumen-ui";

export default function Example() {
  return (
    <ColorPicker defaultValue="#7c6fbd" material="balanced" aria-label="颜色面板">
      <ColorPicker.Area motionMaterial={{ preset: "clear", tint: "var(--primary)" }} />
      <ColorPicker.Sliders />
      <ColorPicker.Fields variant="flat" />
    </ColorPicker>
  );
}
