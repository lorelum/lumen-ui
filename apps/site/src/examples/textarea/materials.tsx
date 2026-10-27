import { Field } from "@lorelum/lumen-ui/components/field";
import { Textarea } from "@lorelum/lumen-ui/components/textarea";

export default function TextareaMaterials() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <Field>
        <Field.Label>Clear</Field.Label>
        <Textarea material="clear" placeholder="通透材质" />
      </Field>
      <Field>
        <Field.Label>Tinted</Field.Label>
        <Textarea material="tinted" placeholder="品牌染色材质" />
      </Field>
    </div>
  );
}
