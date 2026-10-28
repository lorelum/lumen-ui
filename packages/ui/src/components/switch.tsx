import { useState, type ReactElement } from "react";
import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import {
  controlMaterial,
  MaterialFocus,
  useLumenTheme,
  type MaterialColor,
  type MaterialInput,
} from "../themes";
import { MotionMaterialLayers, useMotionMaterialInk } from "./shared/motion-material";
import { usePressMotion } from "./shared/use-press-motion";
import { useSwitchDrag } from "./switch/use-switch-drag";

export type SwitchProps = Omit<SwitchPrimitive.Root.Props, "color"> & {
  size?: "sm" | "default" | "lg";
  color?: MaterialColor;
  material?: MaterialInput;
};
export type SwitchThumbProps = Omit<SwitchPrimitive.Thumb.Props, "color"> & {
  color?: MaterialColor;
  material?: MaterialInput;
  motionMaterial?: MaterialInput;
  motionColor?: MaterialColor;
};
type RootRender = Exclude<NonNullable<SwitchPrimitive.Root.Props["render"]>, ReactElement>;
type ThumbRender = Exclude<NonNullable<SwitchPrimitive.Thumb.Props["render"]>, ReactElement>;

function SwitchSurface({
  nativeProps,
  state,
  render,
  color,
  material,
  size,
}: {
  nativeProps: Parameters<RootRender>[0];
  state: SwitchPrimitive.Root.State;
  render: SwitchProps["render"];
  color: MaterialColor;
  material?: MaterialInput;
  size: NonNullable<SwitchProps["size"]>;
}) {
  const { className, style, children, ref, ...props } = nativeProps;
  const { theme, mode } = useLumenTheme();
  const [focusVisible, setFocusVisible] = useState(false);
  const pressMotion = usePressMotion(state.disabled || state.readOnly);
  const drag = useSwitchDrag(state.disabled || state.readOnly);
  const invalid =
    state.valid === false ||
    (props["aria-invalid"] !== undefined &&
      props["aria-invalid"] !== false &&
      props["aria-invalid"] !== "false");
  const activeColor = invalid ? "danger" : state.checked ? color : "default";
  return useRender({
    defaultTagName: "span",
    render,
    ref,
    state: { ...state },
    stateAttributesMapping: { checked: () => null },
    props: {
      ...mergeProps<"span">(pressMotion, drag, props, {
        onFocus: (event) => setFocusVisible(event.currentTarget.matches(":focus-visible")),
        onBlur: () => setFocusVisible(false),
        onPointerDown: () => setFocusVisible(false),
        onKeyDown: () => setFocusVisible(true),
      }),
      "data-material-focus": state.disabled ? undefined : "",
      "data-motion-selected": state.checked ? "" : undefined,
      "data-invalid": invalid ? "" : undefined,
      className: cn(
        "group/switch relative inline-flex shrink-0 touch-pan-y items-center rounded-full p-[3px] align-middle select-none outline-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-readonly:cursor-default not-data-disabled:not-data-readonly:cursor-pointer data-invalid:[--focus-color:var(--destructive)]",
        size === "sm"
          ? "h-5 w-9 [--switch-thumb:14px] [--switch-travel:16px]"
          : size === "lg"
            ? "h-8 w-14 [--switch-thumb:26px] [--switch-travel:24px]"
            : "h-6 w-11 [--switch-thumb:18px] [--switch-travel:20px]",
        className,
      ),
      style,
      children: (
        <>
          <MotionMaterialLayers
            rest={{
              material:
                material ?? controlMaterial("glass", invalid ? "danger" : "default", theme, mode),
              color: material ? activeColor : undefined,
            }}
            selected={{
              material:
                material ?? controlMaterial("solid", invalid ? "danger" : color, theme, mode),
              color: material ? activeColor : undefined,
            }}
          />
          <MaterialFocus active={!state.disabled && focusVisible} />
          {children}
        </>
      ),
    },
  });
}

function ThumbSurface({
  nativeProps,
  state,
  render,
  material,
  color,
  motionMaterial,
  motionColor,
}: {
  nativeProps: Parameters<ThumbRender>[0];
  state: SwitchPrimitive.Thumb.State;
  render: SwitchThumbProps["render"];
  material?: MaterialInput;
  color: MaterialColor;
  motionMaterial?: MaterialInput;
  motionColor?: MaterialColor;
}) {
  const { className, style, ref, ...props } = nativeProps;
  const { theme, mode } = useLumenTheme();
  const { children, ...elementProps } = props;
  const restMaterial = material ?? controlMaterial("solid", color, theme, mode);
  const ink = useMotionMaterialInk(
    { material: restMaterial, color },
    { material: motionMaterial, color: motionColor ?? color },
  );
  return useRender({
    defaultTagName: "span",
    render,
    ref,
    state: { ...state },
    stateAttributesMapping: { checked: () => null },
    props: {
      ...elementProps,
      "data-motion-surface": "",
      className: cn(
        "pointer-events-none relative z-1 inline-flex size-[var(--switch-thumb)] shrink-0 items-center justify-center rounded-full text-[0.625rem] [&>svg]:size-3",
        className,
      ),
      style: { ...ink, ...style },
      children: (
        <>
          <MotionMaterialLayers
            rest={{
              material: restMaterial,
              color: material ? color : undefined,
            }}
            motionMaterial={motionMaterial}
            motionColor={motionColor ?? color}
          />
          <span className="relative z-1 inline-flex items-center justify-center [&>svg]:size-3">
            {children}
          </span>
        </>
      ),
    },
  });
}

function SwitchThumb({
  color = "default",
  material,
  motionMaterial,
  motionColor,
  render,
  ...props
}: SwitchThumbProps) {
  return (
    <SwitchPrimitive.Thumb
      {...props}
      data-slot="switch-thumb"
      render={(nativeProps, state) => (
        <ThumbSurface
          nativeProps={nativeProps}
          state={state}
          render={render}
          color={color}
          material={material}
          motionMaterial={motionMaterial}
          motionColor={motionColor}
        />
      )}
    />
  );
}
function SwitchRoot({
  size = "default",
  color = "primary",
  material,
  render,
  children,
  ...props
}: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      {...props}
      data-slot="switch"
      data-size={size}
      data-color={color}
      render={(nativeProps, state) => (
        <SwitchSurface
          nativeProps={nativeProps}
          state={state}
          render={render}
          size={size}
          color={color}
          material={material}
        />
      )}
    >
      {children === undefined ? <SwitchThumb /> : children}
    </SwitchPrimitive.Root>
  );
}
export const Switch = /* @__PURE__ */ Object.assign(SwitchRoot, { Thumb: SwitchThumb });
