import { NumberInput } from "@lorelum/lumen-ui/components/number-input";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function Example() {
  return (
    <div className="grid w-64 max-w-full gap-5">
      <Field>
        <Field.Label>每页条数</Field.Label>
        <NumberInput defaultValue={20} min={10} max={100} step={10}>
          <NumberInput.Group>
            <NumberInput.Input />
          </NumberInput.Group>
        </NumberInput>
      </Field>
      <Field>
        <Field.Label>画布宽度</Field.Label>
        <NumberInput defaultValue={1280} min={320} step={10}>
          <NumberInput.Group>
            <NumberInput.Input />
            <span aria-hidden="true" className="pr-2 text-sm text-muted-foreground">
              px
            </span>
            <NumberInput.Decrement />
            <NumberInput.Increment />
          </NumberInput.Group>
        </NumberInput>
      </Field>
    </div>
  );
}
