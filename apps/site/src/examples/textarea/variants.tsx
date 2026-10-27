import { Field } from "@lorelum/lumen-ui/components/field";
import { Textarea } from "@lorelum/lumen-ui/components/textarea";

export default function TextareaVariants() {
  return (
    <div className="grid w-full max-w-lg gap-6 sm:grid-cols-2">
      {(["glass", "flat"] as const).map((variant) => (
        <Field key={variant}>
          <Field.Label>{variant === "glass" ? "Glass" : "Flat"}</Field.Label>
          <Textarea variant={variant} placeholder="输入备注" />
        </Field>
      ))}
    </div>
  );
}
