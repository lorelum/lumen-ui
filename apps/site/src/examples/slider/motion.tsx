import { Slider } from "@lorelum/lumen-ui/components/slider";

export default function SliderMotion() {
  return (
    <Slider defaultValue={45} className="max-w-xs">
      <Slider.Control>
        <Slider.Track />
        <Slider.Thumb aria-label="交互材质音量" motionMaterial="balanced" motionColor="primary" />
      </Slider.Control>
    </Slider>
  );
}
