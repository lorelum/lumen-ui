import { Slider } from "@lorelum/lumen-ui/components/slider";
export default function SliderVertical() {
  return (
    <Slider aria-label="混音音量" orientation="vertical" defaultValue={60}>
      <Slider.Value />
      <Slider.Control />
    </Slider>
  );
}
