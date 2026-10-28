import { NumberInput } from "@lorelum/lumen-ui/components/number-input";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function Example() {
  return (
    <div className="grid w-64 max-w-full gap-5">
      <Field>
        <Field.Label>Glass</Field.Label>
        <NumberInput defaultValue={12}>
          <NumberInput.Group>
            <NumberInput.Decrement />
            <NumberInput.Input />
            <NumberInput.Increment />
          </NumberInput.Group>
        </NumberInput>
      </Field>
      <Field>
        <Field.Label>Flat</Field.Label>
        <NumberInput defaultValue={12}>
          <NumberInput.Group variant="flat">
            <NumberInput.Decrement />
            <NumberInput.Input />
            <NumberInput.Increment />
          </NumberInput.Group>
        </NumberInput>
      </Field>
    </div>
  );
}
