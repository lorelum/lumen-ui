import { NumberInput } from "@lorelum/lumen-ui/components/number-input";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function Example() {
  return (
    <div className="w-64 max-w-full">
      <Field>
        <Field.Label>温度</Field.Label>
        <NumberInput
          defaultValue={0.5}
          min={-2}
          max={2}
          step={0.1}
          smallStep={0.01}
          largeStep={0.5}
          format={{ maximumFractionDigits: 2 }}
        >
          <NumberInput.Group>
            <NumberInput.Decrement />
            <NumberInput.Input />
            <NumberInput.Increment />
          </NumberInput.Group>
        </NumberInput>
      </Field>
      <p className="mt-3 text-sm text-muted-foreground">范围 −2 至 2，每次调整 0.1。</p>
    </div>
  );
}
