import { Field } from "@lorelum/lumen-ui/components/field";
import { Slider } from "@lorelum/lumen-ui/components/slider";
export default function SliderFormat() {
  return (
    <Field className="max-w-xs">
      <Field.Label>生成多样性</Field.Label>
      <Slider
        min={0}
        max={1}
        step={0.01}
        defaultValue={0.65}
        locale="zh-CN"
        format={{ style: "percent" }}
      >
        <Slider.Value />
        <Slider.Control />
      </Slider>
      <Field.Description>拖动或用方向键调整百分比。</Field.Description>
    </Field>
  );
}
