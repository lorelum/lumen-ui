import { Slider } from "@lorelum/lumen-ui/components/slider";
export default function SliderMaterials() {
  return (
    <Slider color="primary" defaultValue={55} className="max-w-xs">
      <Slider.Control>
        <Slider.Track material="clear">
          <Slider.Indicator />
        </Slider.Track>
        <Slider.Thumb aria-label="玻璃滑块音量" material="panel" />
      </Slider.Control>
    </Slider>
  );
}
