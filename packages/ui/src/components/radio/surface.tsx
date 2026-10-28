import { useState, type ReactElement } from "react";
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import {
  controlMaterial,
  resolveMaterial,
  MaterialFocus,
  useLumenTheme,
  useMaterial,
  type MaterialColor,
  type MaterialInput,
} from "../../themes";
import type { RadioVariant } from "../radio";

type RadioRender = Exclude<NonNullable<RadioPrimitive.Root.Props<unknown>["render"]>, ReactElement>;
type RadioSurfaceProps = {
  nativeProps: Parameters<RadioRender>[0];
  state: RadioPrimitive.Root.State;
  render: RadioPrimitive.Root.Props<unknown>["render"];
  variant: RadioVariant;
  color: MaterialColor;
  material?: MaterialInput;
};

export function RadioSurface({
  nativeProps,
  state,
  render,
  variant,
  color,
  material,
}: RadioSurfaceProps) {
  const { className, style, children, ref, ...props } = nativeProps;
  const { theme, mode } = useLumenTheme();
  const [focusVisible, setFocusVisible] = useState(false);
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
  const surfaceMaterial = emphasized
    ? selectedMaterial
    : (material ?? controlMaterial(variant === "flat" ? "flat" : "glass", "default", theme, mode));
  const markColor = resolveMaterial(selectedMaterial, theme, mode, activeColor).foreground;
  const {
    className: materialClassName,
    style: materialStyle,
    ...surfaceProps
  } = useMaterial(surfaceMaterial, {
    color: emphasized ? activeColor : "default",
    interactive: !state.disabled && !state.readOnly,
    shadow: variant === "flat" ? "none" : "sm",
    surface: "control",
  });
  return useRender({
    defaultTagName: "span",
    render,
    ref,
    state: { ...state },
    stateAttributesMapping: { checked: () => null },
    props: {
      ...mergeProps<"span">(surfaceProps, props, {
        onFocus: (event) => setFocusVisible(event.currentTarget.matches(":focus-visible")),
        onBlur: () => setFocusVisible(false),
        onPointerDown: () => setFocusVisible(false),
        onKeyDown: () => setFocusVisible(true),
      }),
      "data-material-focus": state.disabled ? undefined : "",
      "data-invalid": invalid ? "" : undefined,
      className: cn(
        materialClassName,
        "peer relative inline-flex size-5 shrink-0 items-center justify-center rounded-full align-middle select-none outline-none transition-colors duration-150 motion-reduce:transition-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-readonly:cursor-default not-data-disabled:not-data-readonly:cursor-pointer data-invalid:[--focus-color:var(--destructive)]",
        className,
      ),
      style: { ...materialStyle, ...style },
      children: (
        <>
          <MaterialFocus
            active={!state.disabled && focusVisible}
            glow={variant !== "flat" && focusVisible}
          />
          <RadioPrimitive.Indicator
            keepMounted
            data-slot="radio-indicator"
            className="pointer-events-none relative z-1 flex items-center justify-center opacity-0 scale-50 transition-[opacity,scale] duration-150 data-checked:scale-100 data-checked:opacity-100 motion-reduce:transition-none"
            style={{ color: markColor }}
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
