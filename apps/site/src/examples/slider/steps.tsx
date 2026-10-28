import { Slider } from "@lorelum/lumen-ui/components/slider";
export default function SliderSteps() {
  return (
    <Slider
      aria-label="播放速度"
      min={0.5}
      max={2}
      step={0.25}
      largeStep={0.5}
      defaultValue={1}
      className="max-w-xs pb-6"
    >
      <Slider.Value>{(values) => `${values[0]}×`}</Slider.Value>
      <Slider.Control>
        <Slider.Track />
        <>
          {[0.5, 1, 1.5, 2].map((value) => (
            <Slider.Mark key={value} value={value}>
              {value}×
            </Slider.Mark>
          ))}
        </>
        <Slider.Thumb aria-label="播放速度" getAriaValueText={(_, value) => `${value} 倍速`} />
      </Slider.Control>
    </Slider>
  );
}
