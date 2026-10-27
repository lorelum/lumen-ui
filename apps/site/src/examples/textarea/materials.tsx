import { Field } from "@lorelum/lumen-ui/components/field";
import { Textarea } from "@lorelum/lumen-ui/components/textarea";

export default function TextareaMaterials() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <Field>
        <Field.Label>Balanced</Field.Label>
        <Textarea
          material="balanced"
          placeholder="填写备注"
          defaultValue="请在交接时补充处理结果。"
        />
      </Field>
      <Field>
        <Field.Label>Clear</Field.Label>
        <Textarea material="clear" placeholder="填写备注" defaultValue="请在交接时补充处理结果。" />
      </Field>
    </div>
  );
}
