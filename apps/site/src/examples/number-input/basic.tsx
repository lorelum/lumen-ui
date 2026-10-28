import { NumberInput } from "@lorelum/lumen-ui/components/number-input";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function Example() {
  return (
    <div className="w-56 max-w-full">
      <Field>
        <Field.Label>数量</Field.Label>
        <NumberInput min={0}>
          <NumberInput.Group>
            <NumberInput.Decrement />
            <NumberInput.Input placeholder="输入数量" />
            <NumberInput.Increment />
          </NumberInput.Group>
        </NumberInput>
      </Field>
    </div>
  );
}
