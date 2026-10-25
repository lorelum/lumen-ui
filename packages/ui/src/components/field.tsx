import { Field as FieldPrimitive } from "@base-ui/react/field";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const fieldVariants = cva("group/field flex w-full min-w-0 gap-2 data-invalid:text-destructive", {
  variants: {
    orientation: {
      vertical: "flex-col",
      horizontal: "flex-row items-center",
      responsive:
        "flex-col @md/field-group:flex-row @md/field-group:items-center @md/field-group:[&>[data-slot=field-label]]:w-28 @md/field-group:[&>[data-slot=field-label]]:shrink-0",
    },
  },
  defaultVariants: { orientation: "vertical" },
});

export type FieldProps = FieldPrimitive.Root.Props & VariantProps<typeof fieldVariants>;

export function Field({ className, orientation = "vertical", ...props }: FieldProps) {
  return (
    <FieldPrimitive.Root
      data-slot="field"
      data-orientation={orientation}
      className={
        typeof className === "function"
          ? (state) => cn(fieldVariants({ orientation }), className(state))
          : cn(fieldVariants({ orientation }), className)
      }
      {...props}
    />
  );
}

export { FieldLabel, FieldDescription, FieldError } from "./field/messages";
export type { FieldLabelProps, FieldDescriptionProps, FieldErrorProps } from "./field/messages";
export {
  FieldContent,
  FieldGroup,
  FieldSet,
  FieldLegend,
  FieldTitle,
  FieldSeparator,
} from "./field/layout";
export const FieldControl = FieldPrimitive.Control;
export const FieldValidity = FieldPrimitive.Validity;
