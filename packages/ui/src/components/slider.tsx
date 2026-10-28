import * as React from "react";
import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "cn";
import {
  controlMaterial,
  MaterialFocus,
  useLumenTheme,
  useMaterial,
  type MaterialColor,
  type MaterialInput,
} from "../themes";
import { MotionMaterialLayers, useMotionMaterialInk } from "./shared/motion-material";
import { usePressMotion } from "./shared/use-press-motion";

export type SliderProps<Value extends number | readonly number[] = number | readonly number[]> =
  Omit<SliderPrimitive.Root.Props<Value>, "color"> & { color?: MaterialColor };
export type SliderControlProps = SliderPrimitive.Control.Props;
export type SliderTrackProps = Omit<SliderPrimitive.Track.Props, "color"> & {
  material?: MaterialInput;
  color?: MaterialColor;
};
export type SliderIndicatorProps = Omit<SliderPrimitive.Indicator.Props, "color"> & {
  material?: MaterialInput;
  color?: MaterialColor;
};
export type SliderThumbProps = Omit<SliderPrimitive.Thumb.Props, "color"> & {
  material?: MaterialInput;
  color?: MaterialColor;
  motionMaterial?: MaterialInput;
  motionColor?: MaterialColor;
};
export type SliderValueProps = SliderPrimitive.Value.Props;
export type SliderMarkProps = React.ComponentPropsWithRef<"span"> & { value: number };
const Appearance = React.createContext({
  color: "primary" as MaterialColor,
  count: 1,
  label: undefined as string | undefined,
  min: 0,
  max: 100,
  orientation: "horizontal" as "horizontal" | "vertical",
});

function SliderRoot<Value extends number | readonly number[]>({
  color = "primary",
  className,
  children,
  ...props
}: SliderProps<Value>) {
  const value = props.value ?? props.defaultValue;
  const appearance = {
    color,
    count: Array.isArray(value) ? value.length : 1,
    label: props["aria-label"],
    min: props.min ?? 0,
    max: props.max ?? 100,
    orientation: props.orientation ?? "horizontal",
  };
  return (
    <Appearance value={appearance}>
      <SliderPrimitive.Root
        {...props}
        data-slot="slider"
        className={(state) =>
          cn(
            "relative grid min-w-0 gap-2 data-disabled:opacity-50 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-48 data-[orientation=vertical]:justify-items-center",
            typeof className === "function" ? className(state) : className,
          )
        }
      >
        {children === undefined ? <SliderControl /> : children}
      </SliderPrimitive.Root>
    </Appearance>
  );
}
function SliderControl({ className, children, ...props }: SliderControlProps) {
  const { count, label } = React.useContext(Appearance);
  return (
    <SliderPrimitive.Control
      {...props}
      data-slot="slider-control"
      className={(state) =>
        cn(
          "relative flex items-center justify-center select-none data-disabled:cursor-not-allowed not-data-disabled:cursor-pointer data-[orientation=horizontal]:h-10 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-10 data-[orientation=vertical]:min-h-0",
          typeof className === "function" ? className(state) : className,
        )
      }
    >
      {children === undefined ? (
        <>
          <SliderTrack />
          {Array.from({ length: count }, (_, index) => (
            <SliderThumb key={index} index={index} aria-label={label} />
          ))}
        </>
      ) : (
        children
      )}
    </SliderPrimitive.Control>
  );
}
function Surface({
  nativeProps,
  state,
  render,
  kind,
  material,
  color,
  motionMaterial,
  motionColor,
  thumbDisabled,
}: {
  nativeProps: React.ComponentPropsWithRef<"div">;
  state: SliderPrimitive.Root.State;
  render: SliderPrimitive.Track.Props["render"];
  kind: "track" | "indicator" | "thumb";
  material?: MaterialInput;
  color?: MaterialColor;
  motionMaterial?: MaterialInput;
  motionColor?: MaterialColor;
  thumbDisabled?: boolean;
}) {
  const appearance = React.useContext(Appearance);
  const { theme, mode } = useLumenTheme();
  const [focused, setFocused] = React.useState(false);
  const disabled = state.disabled || thumbDisabled === true;
  const pressMotion = usePressMotion(disabled || kind !== "thumb", [
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "ArrowDown",
    "Home",
    "End",
    "PageUp",
    "PageDown",
  ]);
  const { className, style, ref, children, ...props } = nativeProps;
  const resolvedColor = color ?? (kind === "indicator" ? appearance.color : "default");
  const restMaterial =
    material ??
    controlMaterial(kind === "indicator" ? "solid" : "glass", resolvedColor, theme, mode);
  const ink = useMotionMaterialInk(
    { material: restMaterial, color: resolvedColor },
    { material: motionMaterial, color: motionColor ?? resolvedColor },
  );
  const surface = useMaterial(kind === "thumb" ? undefined : restMaterial, {
    color: material ? resolvedColor : undefined,
    interactive: false,
    surface: "control",
    shadow: kind === "thumb" ? "sm" : "none",
  });
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    state: { ...state, disabled },
    props: {
      ...mergeProps<"div">(
        surface,
        pressMotion,
        props,
        kind === "thumb"
          ? {
              onFocusCapture: (event) =>
                setFocused(
                  event.target instanceof Element && event.target.matches(":focus-visible"),
                ),
              onBlurCapture: () => setFocused(false),
              onPointerDown: () => setFocused(false),
            }
          : {},
      ),
      "data-material-focus": kind === "thumb" ? "" : undefined,
      "data-motion-surface": kind === "thumb" ? "" : undefined,
      "data-motion-phase":
        kind === "thumb" &&
        !disabled &&
        state.dragging &&
        state.activeThumbIndex === Number((nativeProps as Record<string, unknown>)["data-index"])
          ? "dragging"
          : undefined,
      className: cn(
        surface.className,
        kind === "track" &&
          "relative rounded-full data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5",
        kind === "indicator" && "rounded-full",
        kind === "thumb" &&
          "size-5 rounded-full outline-none data-disabled:cursor-not-allowed not-data-disabled:cursor-grab data-dragging:cursor-grabbing data-invalid:[--focus-color:var(--destructive)]",
        className,
      ),
      style: { ...surface.style, ...(kind === "thumb" ? ink : {}), ...style },
      children: (
        <>
          {kind === "thumb" && (
            <MotionMaterialLayers
              rest={{ material: restMaterial, color: material ? resolvedColor : undefined }}
              motionMaterial={motionMaterial}
              motionColor={motionColor ?? resolvedColor}
            />
          )}
          {kind === "thumb" && <MaterialFocus active={focused && !disabled} />}
          {children}
        </>
      ),
    },
  });
}
function SliderTrack({ material, color, render, children, ...props }: SliderTrackProps) {
  return (
    <SliderPrimitive.Track
      {...props}
      data-slot="slider-track"
      render={(nativeProps, state) => (
        <Surface
          nativeProps={nativeProps}
          state={state}
          render={render}
          kind="track"
          material={material}
          color={color}
        />
      )}
    >
      {children === undefined ? <SliderIndicator /> : children}
    </SliderPrimitive.Track>
  );
}
function SliderIndicator({ material, color, render, ...props }: SliderIndicatorProps) {
  return (
    <SliderPrimitive.Indicator
      {...props}
      data-slot="slider-indicator"
      render={(nativeProps, state) => (
        <Surface
          nativeProps={nativeProps}
          state={state}
          render={render}
          kind="indicator"
          material={material}
          color={color}
        />
      )}
    />
  );
}
function SliderThumb({
  material,
  color,
  motionMaterial,
  motionColor,
  render,
  ...props
}: SliderThumbProps) {
  return (
    <SliderPrimitive.Thumb
      {...props}
      data-slot="slider-thumb"
      render={(nativeProps, state) => (
        <Surface
          nativeProps={nativeProps}
          state={state}
          render={render}
          kind="thumb"
          thumbDisabled={props.disabled}
          motionMaterial={motionMaterial}
          motionColor={motionColor}
          material={material}
          color={color}
        />
      )}
    />
  );
}
function SliderValue({ className, ...props }: SliderValueProps) {
  return (
    <SliderPrimitive.Value
      {...props}
      data-slot="slider-value"
      className={(state) =>
        cn(
          "text-sm text-muted-foreground tabular-nums",
          typeof className === "function" ? className(state) : className,
        )
      }
    />
  );
}
function SliderMark({ value, className, style, children, ...props }: SliderMarkProps) {
  const { min, max, orientation } = React.useContext(Appearance);
  const vertical = orientation === "vertical";
  const percent = ((value - min) / (max - min)) * 100;
  if (value < min || value > max) return null;
  return (
    <span
      {...props}
      aria-hidden="true"
      data-slot="slider-mark"
      className={cn("pointer-events-none absolute size-1 rounded-full bg-foreground/35", className)}
      style={{
        ...(vertical
          ? { bottom: `${percent}%`, left: "50%", translate: "-50% 50%" }
          : {
              insetInlineStart: `${percent}%`,
              top: "50%",
              transform: "translateX(-50%)",
              translate: "0 -50%",
            }),
        ...style,
      }}
    >
      {children !== undefined && (
        <span
          className={cn(
            "absolute whitespace-nowrap text-xs text-muted-foreground tabular-nums",
            vertical ? "top-1/2 left-5 -translate-y-1/2" : "top-5 left-1/2 -translate-x-1/2",
          )}
        >
          {children}
        </span>
      )}
    </span>
  );
}
export const Slider = /* @__PURE__ */ Object.assign(SliderRoot, {
  Control: SliderControl,
  Track: SliderTrack,
  Indicator: SliderIndicator,
  Thumb: SliderThumb,
  Value: SliderValue,
  Mark: SliderMark,
});
