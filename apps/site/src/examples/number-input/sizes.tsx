import { NumberInput } from "@lorelum/lumen-ui/components/number-input";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function Example() {
  return (
    <div className="grid w-64 max-w-full gap-5">
      <Field>
        <Field.Label>Small</Field.Label>
        <NumberInput defaultValue={8}>
          <NumberInput.Group size="sm">
            <NumberInput.Decrement />
            <NumberInput.Input />
            <NumberInput.Increment />
          </NumberInput.Group>
        </NumberInput>
      </Field>
      <Field>
        <Field.Label>Default</Field.Label>
        <NumberInput defaultValue={8}>
          <NumberInput.Group size="default">
            <NumberInput.Decrement />
            <NumberInput.Input />
            <NumberInput.Increment />
          </NumberInput.Group>
        </NumberInput>
      </Field>
      <Field>
        <Field.Label>Large</Field.Label>
        <NumberInput defaultValue={8}>
          <NumberInput.Group size="lg">
            <NumberInput.Decrement />
            <NumberInput.Input />
            <NumberInput.Increment />
          </NumberInput.Group>
        </NumberInput>
      </Field>
    </div>
  );
}
