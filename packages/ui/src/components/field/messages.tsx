import { Field as FieldPrimitive } from "@base-ui/react/field";
import { cn } from "cn";

export type FieldLabelProps = FieldPrimitive.Label.Props;
export type FieldDescriptionProps = FieldPrimitive.Description.Props;
export type FieldErrorProps = FieldPrimitive.Error.Props & {
  errors?: Array<{ message?: string } | undefined>;
};

export function FieldLabel({ className, ...props }: FieldLabelProps) {
  const base =
    "inline-flex w-fit items-center gap-2 text-sm leading-5 font-medium select-none data-disabled:cursor-not-allowed data-disabled:opacity-50";
  return (
    <FieldPrimitive.Label
      data-slot="field-label"
      className={
        typeof className === "function"
          ? (state) => cn(base, className(state))
          : cn(base, className)
      }
      {...props}
    />
  );
}

export function FieldDescription({ className, ...props }: FieldDescriptionProps) {
  const base = "text-sm leading-5 text-muted-foreground";
  return (
    <FieldPrimitive.Description
      data-slot="field-description"
      className={
        typeof className === "function"
          ? (state) => cn(base, className(state))
          : cn(base, className)
      }
      {...props}
    />
  );
}

export function FieldError({ className, children, errors, match, ...props }: FieldErrorProps) {
  const messages = [...new Set(errors?.map((error) => error?.message).filter(Boolean))];
  const content =
    children !== undefined ? (
      children
    ) : messages.length > 1 ? (
      <ul className="flex list-disc flex-col gap-1 pl-4">
        {messages.map((message) => (
          <li key={message}>{message}</li>
        ))}
      </ul>
    ) : (
      messages[0]
    );
  const base =
    "text-sm leading-5 text-destructive data-ending-style:hidden [&>ul]:list-disc [&>ul]:pl-4";
  return (
    <FieldPrimitive.Error
      data-slot="field-error"
      role="alert"
      match={match ?? (errors ? messages.length > 0 : undefined)}
      className={
        typeof className === "function"
          ? (state) => cn(base, className(state))
          : cn(base, className)
      }
      {...props}
      {...(content !== undefined ? { children: content } : {})}
    />
  );
}
