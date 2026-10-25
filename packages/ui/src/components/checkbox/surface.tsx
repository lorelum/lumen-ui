import { useState, type ReactElement } from "react";
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import {
  resolveMaterial,
  MaterialFocus,
  useLumenTheme,
  useMaterial,
  type MaterialColor,
  type MaterialInput,
} from "../../themes";
import { checkboxMaterial, type CheckboxVariant } from "./appearance";
import { CheckboxMark } from "./mark";

type CheckboxRender = Exclude<NonNullable<CheckboxPrimitive.Root.Props["render"]>, ReactElement>;

type CheckboxSurfaceProps = {
  nativeProps: Parameters<CheckboxRender>[0];
  state: CheckboxPrimitive.Root.State;
  render: CheckboxPrimitive.Root.Props["render"];
  variant: CheckboxVariant;
  color: MaterialColor;
  material?: MaterialInput;
};

export function CheckboxSurface({
  nativeProps,
  state,
  render,
  variant,
  color,
  material,
}: CheckboxSurfaceProps) {
  const { className, style, children, ref, ...props } = nativeProps;
  const { theme, mode } = useLumenTheme();
  const [focusVisible, setFocusVisible] = useState(false);
  const invalid =
    state.valid === false ||
    (props["aria-invalid"] !== undefined &&
      props["aria-invalid"] !== false &&
      props["aria-invalid"] !== "false");
  const selected = state.checked || state.indeterminate;
  const activeColor = invalid ? "danger" : color;
  const emphasized = selected || invalid;
  const surfaceVariant = emphasized ? variant : variant === "flat" ? "flat" : "glass";
  const selectedVariant = invalid && variant === "solid" ? "glass" : variant;
  const selectedMaterial = material ?? checkboxMaterial(selectedVariant, activeColor, theme, mode);
  const surfaceMaterial = emphasized
    ? selectedMaterial
    : (material ?? checkboxMaterial(surfaceVariant, "default", theme, mode));
  // 勾号始终使用选中表面的前景色，不随未选中表面的文字色插值。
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
    // checked / unchecked 的标记由 Primitive 计算，半选时不额外添加 checked。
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
        "peer relative inline-flex shrink-0 items-center justify-center align-middle select-none outline-none transition-colors duration-150 motion-reduce:transition-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-readonly:cursor-default not-data-disabled:not-data-readonly:cursor-pointer data-invalid:[--focus-color:var(--destructive)]",
        "size-5 rounded-[min(var(--radius),0.375rem)]",
        className,
      ),
      style: { ...materialStyle, ...style },
      children: (
        <>
          <MaterialFocus
            active={!state.disabled && focusVisible}
            glow={variant !== "flat" && focusVisible}
          />
          <CheckboxPrimitive.Indicator
            keepMounted
            data-slot="checkbox-indicator"
            data-selected={selected ? "" : undefined}
            className="pointer-events-none relative z-1 grid size-full place-items-center transition-[visibility] duration-0 not-data-selected:invisible not-data-selected:delay-200 motion-reduce:transition-none [&>svg]:size-3.5"
            style={{ color: markColor }}
          >
            {children === undefined ? (
              <CheckboxMark selected={selected} indeterminate={state.indeterminate} />
            ) : (
              children
            )}
          </CheckboxPrimitive.Indicator>
        </>
      ),
    },
  });
}
