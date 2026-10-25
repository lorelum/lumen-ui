import { Form as FormPrimitive } from "@base-ui/react/form";
import { cn } from "cn";

export type FormProps<Values extends Record<string, unknown> = Record<string, unknown>> =
  FormPrimitive.Props<Values>;

export function Form<Values extends Record<string, unknown> = Record<string, unknown>>({
  className,
  ...props
}: FormProps<Values>) {
  return (
    <FormPrimitive<Values>
      data-slot="form"
      className={
        typeof className === "function"
          ? (state) => cn("flex flex-col gap-6", className(state))
          : cn("flex flex-col gap-6", className)
      }
      {...props}
    />
  );
}
