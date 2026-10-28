import { Slider } from "@lorelum/lumen-ui/components/slider";
export default function SliderRange() {
  return (
    <Slider
      defaultValue={[20, 70]}
      minStepsBetweenValues={10}
      thumbCollisionBehavior="none"
      className="max-w-xs"
    >
      <Slider.Value>{(values) => `${values[0]} – ${values[1]}`}</Slider.Value>
      <Slider.Control>
        <Slider.Track />
        <Slider.Thumb index={0} aria-label="价格下限" />
        <Slider.Thumb index={1} aria-label="价格上限" />
      </Slider.Control>
    </Slider>
  );
}
