"use client";

import { useSurfaceMaterial } from "./shared/use-surface-material";

import * as React from "react";
import { NumberField as Primitive } from "@base-ui/react/number-field";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { Minus, Plus } from "lucide-react";
import { cn } from "cn";
import { controlMaterial, MaterialFocus, type MaterialInput } from "../themes";
import { formControlInvalid, formControlLayout, formControlStepper } from "./shared/form-control";
import { useControlFocus } from "./shared/use-control-focus";

function classes<State>(
  base: string,
  value: string | ((state: State) => string | undefined) | undefined,
) {
  return typeof value === "function" ? (state: State) => cn(base, value(state)) : cn(base, value);
}

export type NumberInputProps = Primitive.Root.Props;
export type NumberInputInputProps = Primitive.Input.Props;
export type NumberInputIncrementProps = Primitive.Increment.Props;
export type NumberInputDecrementProps = Primitive.Decrement.Props;
export type NumberInputGroupProps = Primitive.Group.Props & {
  variant?: "glass" | "flat";
  size?: "sm" | "default" | "lg";
  material?: MaterialInput;
  focusEffect?: boolean;
};

function NumberInputRoot({ className, ...props }: NumberInputProps) {
  return (
    <Primitive.Root {...props} data-slot="number-input" className={classes("min-w-0", className)} />
  );
}

type GroupRender = Exclude<NonNullable<Primitive.Group.Props["render"]>, React.ReactElement>;
function GroupSurface({
  nativeProps,
  state,
  material,
  variant,
  focusEffect,
  render,
}: {
  nativeProps: Parameters<GroupRender>[0];
  state: Primitive.Group.State;
  material: MaterialInput;
  variant: "glass" | "flat";
  focusEffect: boolean;
  render: Primitive.Group.Props["render"];
}) {
  const { className, style, ref, children, ...props } = nativeProps;
  const focus = useControlFocus({ policy: "input", within: true, disabled: state.disabled });
  const invalid = formControlInvalid(state.valid, props["aria-invalid"]);
  const surface = useSurfaceMaterial(material, {
    interactive: !state.disabled && !state.readOnly,
    shadow: variant === "flat" ? "none" : "sm",
  });
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    state: { ...state },
    props: {
      ...mergeProps<"div">(surface, props, focus.focusProps),
      "data-material-focus": focusEffect && !state.disabled ? "" : undefined,
      "data-invalid": invalid ? "" : undefined,
      className: cn(
        surface.className,
        className,
        !focusEffect && "data-focus-visible:outline-1 data-focus-visible:outline-ring",
        !focusEffect && invalid && "outline-1 outline-offset-0 outline-destructive/50",
      ),
      style: { ...surface.style, ...style },
      children: (
        <>
          {focusEffect && <MaterialFocus active={focus.active} glow={variant !== "flat"} />}
          {children}
        </>
      ),
    },
  });
}

function NumberInputGroup({
  variant = "glass",
  size = "default",
  material,
  focusEffect = true,
  className,
  render,
  ...props
}: NumberInputGroupProps) {
  return (
    <Primitive.Group
      {...props}
      data-slot="number-input-group"
      data-variant={variant}
      data-size={size}
      className={classes(cn(formControlLayout(size, "stepper"), "flex w-full gap-1"), className)}
      render={(nativeProps, state) => (
        <GroupSurface
          nativeProps={nativeProps}
          state={state}
          material={material ?? controlMaterial(variant)}
          variant={variant}
          focusEffect={focusEffect}
          render={render}
        />
      )}
    />
  );
}

function NumberInputInput({ className, ...props }: NumberInputInputProps) {
  return (
    <Primitive.Input
      {...props}
      data-slot="number-input-input"
      className={classes(
        "relative z-1 cursor-text h-full w-full min-w-0 flex-1 rounded-[inherit] border-0 bg-transparent px-2 [font:inherit] text-center tabular-nums text-inherit outline-none selection:bg-primary/20 placeholder:text-muted-foreground placeholder:opacity-100 disabled:cursor-not-allowed",
        className,
      )}
    />
  );
}

function NumberInputDecrement({ className, children, ...props }: NumberInputDecrementProps) {
  return (
    <Primitive.Decrement
      data-lumen-action=""
      aria-label="减少数值"
      {...props}
      data-slot="number-input-decrement"
      className={classes(formControlStepper, className)}
    >
      {children ?? <Minus aria-hidden="true" />}
    </Primitive.Decrement>
  );
}
function NumberInputIncrement({ className, children, ...props }: NumberInputIncrementProps) {
  return (
    <Primitive.Increment
      data-lumen-action=""
      aria-label="增加数值"
      {...props}
      data-slot="number-input-increment"
      className={classes(formControlStepper, className)}
    >
      {children ?? <Plus aria-hidden="true" />}
    </Primitive.Increment>
  );
}

export const NumberInput = /* @__PURE__ */ Object.assign(NumberInputRoot, {
  Group: NumberInputGroup,
  Input: NumberInputInput,
  Decrement: NumberInputDecrement,
  Increment: NumberInputIncrement,
});
