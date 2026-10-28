import { Field } from "@lorelum/lumen-ui/components/field";
import { Slider } from "@lorelum/lumen-ui/components/slider";
export default function SliderDisabled() {
  return (
    <Field disabled className="max-w-xs">
      <Field.Label>Disabled</Field.Label>
      <Slider defaultValue={40}>
        <Slider.Value />
        <Slider.Control />
      </Slider>
    </Field>
  );
}
