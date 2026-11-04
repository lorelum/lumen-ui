import { useSurfaceMaterial } from "./shared/use-surface-material";
import { Field as FieldPrimitive } from "@base-ui/react/field";
import { mergeProps } from "@base-ui/react/merge-props";
import type { ReactNode } from "react";
import { cn } from "cn";
import { controlMaterial, MaterialFocus, type MaterialInput } from "../themes";
import { useControlFocus } from "./shared/use-control-focus";
import { TextareaControl, type TextareaControlProps } from "./shared/textarea-control";

export type TextareaProps = Omit<TextareaControlProps, "focusVisible" | "surface"> & {
  variant?: "glass" | "flat";
  material?: MaterialInput;
  focusEffect?: boolean;
};
function TextareaSurface({
  state,
  variant,
  material,
  focusEffect,
  invalid,
  children,
}: {
  state: FieldPrimitive.Control.State;
  variant: "glass" | "flat";
  material: MaterialInput;
  focusEffect: boolean;
  invalid: boolean;
  children: ReactNode;
}) {
  const focus = useControlFocus({ policy: "input", within: true, disabled: state.disabled });
  const surface = useSurfaceMaterial(material, {
    interactive: !state.disabled,
    shadow: variant === "flat" ? "none" : "sm",
  });
  return (
    <span
      {...mergeProps<"span">(surface, focus.focusProps)}
      data-slot="textarea-surface"
      data-variant={variant}
      data-disabled={state.disabled ? "" : undefined}
      data-invalid={invalid ? "" : undefined}
      data-material-focus={focusEffect && !state.disabled ? "" : undefined}
      className={cn(
        surface.className,
        "relative block w-full min-w-0 rounded-lg font-normal tracking-[-0.015em] data-disabled:opacity-50 data-invalid:[--focus-color:var(--destructive)] data-invalid:[--ring:var(--destructive)]",
        !focusEffect && invalid && "outline-1 outline-destructive/50",
      )}
    >
      {focusEffect && <MaterialFocus active={focus.active} glow={variant !== "flat"} />}
      {children}
    </span>
  );
}
export function Textarea({
  variant = "glass",
  material,
  focusEffect = true,
  ...props
}: TextareaProps) {
  return (
    <TextareaControl
      {...props}
      focusVisible={!focusEffect}
      surface={(control, state) => (
        <TextareaSurface
          state={state}
          variant={variant}
          material={material ?? controlMaterial(variant)}
          focusEffect={focusEffect}
          invalid={
            state.valid === false ||
            (props["aria-invalid"] !== undefined &&
              props["aria-invalid"] !== false &&
              props["aria-invalid"] !== "false")
          }
        >
          {control}
        </TextareaSurface>
      )}
    />
  );
}
