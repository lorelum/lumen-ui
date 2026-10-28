import { useState, type ReactElement } from "react";
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import {
  controlMaterial,
  MaterialFocus,
  useLumenTheme,
  type MaterialColor,
  type MaterialInput,
} from "../../themes";
import type { RadioVariant } from "../radio";
import { MotionMaterialLayers, useMotionMaterialInk } from "../shared/motion-material";
import { usePressMotion } from "../shared/use-press-motion";

type RadioRender = Exclude<NonNullable<RadioPrimitive.Root.Props<unknown>["render"]>, ReactElement>;
type RadioSurfaceProps = {
  nativeProps: Parameters<RadioRender>[0];
  state: RadioPrimitive.Root.State;
  render: RadioPrimitive.Root.Props<unknown>["render"];
  variant: RadioVariant;
  color: MaterialColor;
  material?: MaterialInput;
  motionMaterial?: MaterialInput;
  motionColor?: MaterialColor;
};

export function RadioSurface({
  nativeProps,
  state,
  render,
  variant,
  color,
  material,
  motionMaterial,
  motionColor,
}: RadioSurfaceProps) {
  const { className, style, children, ref, ...props } = nativeProps;
  const { theme, mode } = useLumenTheme();
  const [focusVisible, setFocusVisible] = useState(false);
  const pressMotion = usePressMotion(state.disabled || state.readOnly);
  const invalid =
    state.valid === false ||
    (props["aria-invalid"] !== undefined &&
      props["aria-invalid"] !== false &&
      props["aria-invalid"] !== "false");
  const activeColor = invalid ? "danger" : color;
  const emphasized = state.checked || invalid;
  const selectedVariant = invalid && variant === "solid" ? "glass" : variant;
  const selectedRecipe = controlMaterial(selectedVariant, activeColor, theme, mode);
  const selectedMaterial =
    material ??
    (selectedVariant === "solid" && activeColor !== "default"
      ? { ...selectedRecipe, foreground: "var(--control-checked-foreground)" }
      : selectedRecipe);
  const restMaterial =
    material ?? controlMaterial(variant === "flat" ? "flat" : "glass", "default", theme, mode);
  const ink = useMotionMaterialInk(
    { material: selectedMaterial, color: activeColor },
    { material: motionMaterial, color: motionColor ?? activeColor },
  );
  return useRender({
    defaultTagName: "span",
    render,
    ref,
    state: { ...state },
    stateAttributesMapping: { checked: () => null },
    props: {
      ...mergeProps<"span">(pressMotion, props, {
        onFocus: (event) => setFocusVisible(event.currentTarget.matches(":focus-visible")),
        onBlur: () => setFocusVisible(false),
        onPointerDown: () => setFocusVisible(false),
        onKeyDown: () => setFocusVisible(true),
      }),
      "data-material-focus": state.disabled ? undefined : "",
      "data-motion-surface": "",
      "data-motion-selected": emphasized ? "" : undefined,
      "data-invalid": invalid ? "" : undefined,
      className: cn(
        "peer relative inline-flex size-5 shrink-0 items-center justify-center rounded-full align-middle select-none outline-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-readonly:cursor-default not-data-disabled:not-data-readonly:cursor-pointer data-invalid:[--focus-color:var(--destructive)]",
        className,
      ),
      style: { ...ink, ...style },
      children: (
        <>
          <MotionMaterialLayers
            rest={{ material: restMaterial, color: "default" }}
            selected={{ material: selectedMaterial, color: activeColor }}
            motionMaterial={motionMaterial}
            motionColor={motionColor ?? activeColor}
            shadow={variant === "flat" ? "none" : "sm"}
          />
          <MaterialFocus
            active={!state.disabled && focusVisible}
            glow={variant !== "flat" && focusVisible}
          />
          <RadioPrimitive.Indicator
            keepMounted
            data-slot="radio-indicator"
            className="pointer-events-none relative z-1 flex items-center justify-center opacity-0 scale-50 data-checked:scale-100 data-checked:opacity-100 motion-reduce:scale-100"
          >
            {children === undefined ? (
              <span className="size-2 rounded-full bg-current" />
            ) : (
              children
            )}
          </RadioPrimitive.Indicator>
        </>
      ),
    },
  });
}
