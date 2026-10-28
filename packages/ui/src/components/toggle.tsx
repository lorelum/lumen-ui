"use client";

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "cn";
import { useState, type ReactElement, type RefAttributes } from "react";
import {
  controlMaterial,
  MaterialFocus,
  useLumenTheme,
  type MaterialColor,
  type MaterialInput,
} from "../themes";
import { buttonVariants, type ButtonProps } from "./button";
import { MotionMaterialLayers, useMotionMaterialInk } from "./shared/motion-material";
import { usePressMotion } from "./shared/use-press-motion";

export type ToggleProps<Value extends string = string> = Omit<
  TogglePrimitive.Props<Value>,
  "color"
> &
  RefAttributes<HTMLButtonElement> & {
    variant?: "glass" | "flat";
    size?: ButtonProps["size"];
    color?: MaterialColor;
    material?: MaterialInput;
    motionMaterial?: MaterialInput;
    motionColor?: MaterialColor;
  };
export type ToggleGroupProps<Value extends string = string> = ToggleGroupPrimitive.Props<Value> &
  RefAttributes<HTMLDivElement>;

type ToggleRender = Exclude<NonNullable<TogglePrimitive.Props["render"]>, ReactElement>;
type SurfaceProps = Pick<
  ToggleProps,
  "variant" | "size" | "color" | "material" | "motionMaterial" | "motionColor" | "render"
> & {
  nativeProps: Parameters<ToggleRender>[0];
  state: TogglePrimitive.State;
};

function ToggleSurface({
  nativeProps,
  state,
  render,
  variant = "glass",
  size = "default",
  color = "primary",
  material,
  motionMaterial,
  motionColor,
}: SurfaceProps) {
  const { children, className, style, ref, ...props } = nativeProps;
  const { theme, mode } = useLumenTheme();
  const [focusVisible, setFocusVisible] = useState(false);
  const pressMotion = usePressMotion(state.disabled);
  const rest = {
    material: material ?? controlMaterial(variant, "default", theme, mode),
    color: "default",
  };
  const selected = { material: material ?? controlMaterial(variant, color, theme, mode), color };
  const ink = useMotionMaterialInk(state.pressed ? selected : rest, {
    material: motionMaterial,
    color: motionColor ?? color,
  });
  return useRender({
    defaultTagName: "button",
    render,
    ref,
    state: { ...state },
    props: {
      ...mergeProps<"button">(pressMotion, props, {
        onFocus: (event) => setFocusVisible(event.currentTarget.matches(":focus-visible")),
        onBlur: () => setFocusVisible(false),
        onPointerDown: () => setFocusVisible(false),
        onKeyDown: () => setFocusVisible(true),
      }),
      "data-material-focus": state.disabled ? undefined : "",
      "data-motion-surface": "",
      "data-motion-selected": state.pressed ? "" : undefined,
      className: cn(
        buttonVariants({ variant, size }),
        "relative isolate motion-safe:active:enabled:scale-100 focus-visible:ring-0 [--control-expand-x:var(--control-press-scale)] [--control-expand-y:var(--control-press-scale)] data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      ),
      style: { ...ink, ...style },
      children: (
        <>
          <MotionMaterialLayers
            rest={rest}
            selected={selected}
            motionMaterial={motionMaterial}
            motionColor={motionColor ?? color}
            shadow={variant === "flat" ? "none" : "sm"}
          />
          <MaterialFocus
            active={!state.disabled && focusVisible}
            glow={variant !== "flat" && focusVisible}
          />
          <span className="relative z-1 inline-flex items-center justify-center gap-[inherit]">
            {children}
          </span>
        </>
      ),
    },
  });
}

function ToggleRoot<Value extends string>({
  variant = "glass",
  size = "default",
  color = "primary",
  material,
  motionMaterial,
  motionColor,
  render,
  ...props
}: ToggleProps<Value>) {
  return (
    <TogglePrimitive
      {...props}
      data-slot="toggle"
      data-variant={variant}
      data-color={color}
      render={(nativeProps, state) => (
        <ToggleSurface
          nativeProps={nativeProps}
          state={state}
          render={render}
          variant={variant}
          size={size}
          color={color}
          material={material}
          motionMaterial={motionMaterial}
          motionColor={motionColor}
        />
      )}
    />
  );
}

function ToggleGroup<Value extends string>({ className, ...props }: ToggleGroupProps<Value>) {
  const base =
    "inline-flex items-center gap-2 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch";
  return (
    <ToggleGroupPrimitive
      {...props}
      data-slot="toggle-group"
      className={
        typeof className === "function"
          ? (state) => cn(base, className(state))
          : cn(base, className)
      }
    />
  );
}

export const Toggle = /* @__PURE__ */ Object.assign(ToggleRoot, { Group: ToggleGroup });
