"use client";

import * as React from "react";
import { NumberField as Primitive } from "@base-ui/react/number-field";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { Minus, Plus } from "lucide-react";
import { cn } from "cn";
import { controlMaterial, MaterialFocus, useMaterial, type MaterialInput } from "../themes";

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
  const [focused, setFocused] = React.useState(false);
  const surface = useMaterial(material, {
    surface: "control",
    interactive: !state.disabled && !state.readOnly,
    shadow: variant === "flat" ? "none" : "sm",
  });
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    state: { ...state },
    props: {
      ...mergeProps<"div">(surface, props, {
        onFocusCapture: () => setFocused(true),
        onBlurCapture: (event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        },
      }),
      "data-material-focus": focusEffect && !state.disabled ? "" : undefined,
      className: cn(
        surface.className,
        className,
        !focusEffect &&
          state.valid === false &&
          "outline-1 outline-offset-0 outline-destructive/50",
      ),
      style: { ...surface.style, ...style },
      children: (
        <>
          {focusEffect && (
            <MaterialFocus active={focused && !state.disabled} glow={variant !== "flat"} />
          )}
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
      className={classes(
        cn(
          "relative flex w-full min-w-0 items-center gap-1 rounded-lg font-normal tracking-[-0.015em] data-disabled:cursor-not-allowed data-disabled:opacity-50 data-invalid:[--focus-color:var(--destructive)] data-invalid:[--ring:var(--destructive)]",
          size === "sm"
            ? "h-9 px-1 text-sm"
            : size === "lg"
              ? "h-13 px-2 text-base"
              : "h-11.5 px-1.5 text-sm",
        ),
        className,
      )}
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
        "relative z-1 h-full w-full min-w-0 flex-1 rounded-[inherit] border-0 bg-transparent px-2 text-center text-base tabular-nums text-inherit outline-none selection:bg-primary/20 placeholder:text-muted-foreground placeholder:opacity-100 disabled:cursor-not-allowed md:text-[length:inherit]",
        className,
      )}
    />
  );
}

const stepperClass =
  "relative z-1 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground outline-none transition-colors duration-[var(--control-motion-duration)] ease-[var(--control-motion-easing)] hover:bg-foreground/5 hover:text-foreground active:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-ring/30 data-disabled:cursor-not-allowed data-disabled:opacity-40 data-disabled:hover:bg-transparent data-disabled:hover:text-muted-foreground motion-reduce:transition-none [&_svg]:size-4";
function NumberInputDecrement({ className, children, ...props }: NumberInputDecrementProps) {
  return (
    <Primitive.Decrement
      aria-label="减少数值"
      {...props}
      data-slot="number-input-decrement"
      className={classes(stepperClass, className)}
    >
      {children ?? <Minus aria-hidden="true" />}
    </Primitive.Decrement>
  );
}
function NumberInputIncrement({ className, children, ...props }: NumberInputIncrementProps) {
  return (
    <Primitive.Increment
      aria-label="增加数值"
      {...props}
      data-slot="number-input-increment"
      className={classes(stepperClass, className)}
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
