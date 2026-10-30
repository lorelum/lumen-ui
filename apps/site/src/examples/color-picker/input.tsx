import { ColorPicker } from "@lorelum/lumen-ui";

export default function Example() {
  return (
    <ColorPicker defaultValue="#7259e8" alpha aria-label="输入颜色文本">
      <ColorPicker.Area />
      <ColorPicker.Sliders />
      <div className="flex items-start gap-3">
        <ColorPicker.Swatch />
        <ColorPicker.Input placeholder="#RRGGBBAA" aria-label="完整颜色值" />
      </div>
    </ColorPicker>
  );
}
