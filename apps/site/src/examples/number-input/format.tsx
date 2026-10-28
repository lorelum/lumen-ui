import { NumberInput } from "@lorelum/lumen-ui/components/number-input";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function Example() {
  return (
    <div className="grid w-64 max-w-full gap-5">
      <Field>
        <Field.Label>预算</Field.Label>
        <NumberInput
          defaultValue={1280}
          min={0}
          step={10}
          locale="zh-CN"
          format={{
            style: "currency",
            currency: "CNY",
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }}
        >
          <NumberInput.Group>
            <NumberInput.Decrement />
            <NumberInput.Input />
            <NumberInput.Increment />
          </NumberInput.Group>
        </NumberInput>
      </Field>
      <Field>
        <Field.Label>折扣比例</Field.Label>
        <NumberInput
          defaultValue={0.15}
          min={0}
          max={1}
          step={0.01}
          locale="zh-CN"
          format={{ style: "percent", maximumFractionDigits: 1 }}
        >
          <NumberInput.Group>
            <NumberInput.Decrement />
            <NumberInput.Input />
            <NumberInput.Increment />
          </NumberInput.Group>
        </NumberInput>
      </Field>
    </div>
  );
}
