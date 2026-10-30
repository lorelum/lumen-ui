import { ColorPicker } from "@lorelum/lumen-ui";

export default function Example() {
  return (
    <ColorPicker defaultValue="#7259e8" aria-label="选择预设颜色">
      <ColorPicker.Area />
      <ColorPicker.Sliders />
      <ColorPicker.Fields />
      <ColorPicker.Presets
        colors={[
          "#171717",
          "#ffffff",
          "#e65054",
          "#f3a33c",
          "#19a974",
          "#168cd4",
          "#7259e8",
          "#d45cb0",
        ]}
      />
    </ColorPicker>
  );
}
