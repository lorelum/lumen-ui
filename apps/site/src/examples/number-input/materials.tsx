import { NumberInput } from "@lorelum/lumen-ui/components/number-input";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function Example() {
  return (
    <div className="grid w-64 max-w-full gap-5">
      <Field>
        <Field.Label>Clear</Field.Label>
        <NumberInput defaultValue={24}>
          <NumberInput.Group material="clear">
            <NumberInput.Decrement />
            <NumberInput.Input />
            <NumberInput.Increment />
          </NumberInput.Group>
        </NumberInput>
      </Field>
      <Field>
        <Field.Label>轻染色预算</Field.Label>
        <NumberInput defaultValue={800} min={0}>
          <NumberInput.Group material={{ preset: "balanced", tint: "var(--primary)" }}>
            <NumberInput.Decrement />
            <NumberInput.Input />
            <NumberInput.Increment />
          </NumberInput.Group>
        </NumberInput>
      </Field>
    </div>
  );
}
