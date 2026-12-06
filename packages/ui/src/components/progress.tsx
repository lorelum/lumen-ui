import * as React from "react";
import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import {
  controlMaterial,
  useLumenTheme,
  useMaterial,
  type MaterialColor,
  type MaterialInput,
} from "../themes";
import { ProgressAppearanceContext } from "./progress/context";
import { CircularProgress } from "./progress/circular";
import {
  progressSizes,
  progressSurfaceOptions,
  progressMotionStyle,
  type ProgressSize,
} from "./progress/appearance";

export type ProgressProps = Omit<ProgressPrimitive.Root.Props, "color"> & {
  size?: ProgressSize;
  color?: MaterialColor;
  speed?: number;
};
export type ProgressTrackProps = Omit<ProgressPrimitive.Track.Props, "color"> & {
  material?: MaterialInput;
  color?: MaterialColor;
};
export type ProgressIndicatorProps = Omit<ProgressPrimitive.Indicator.Props, "color"> & {
  material?: MaterialInput;
  color?: MaterialColor;
};

function ProgressRoot({
  className,
  children,
  size = "default",
  color = "primary",
  speed = 1,
  style,
  ...props
}: ProgressProps) {
  const motionStyle = progressMotionStyle(speed);
  const appearance = React.useMemo(() => ({ size, color }), [size, color]);
  const baseClassName =
    "grid w-full min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2";
  return (
    <ProgressAppearanceContext value={appearance}>
      <ProgressPrimitive.Root
        data-slot="progress"
        data-size={size}
        data-color={color}
        className={
          typeof className === "function"
            ? (state) => cn(baseClassName, className(state))
            : cn(baseClassName, className)
        }
        style={
          typeof style === "function"
            ? (state) => ({ ...motionStyle, ...style(state) })
            : { ...motionStyle, ...style }
        }
        {...props}
      >
        {children === undefined ? <ProgressTrack /> : children}
      </ProgressPrimitive.Root>
    </ProgressAppearanceContext>
  );
}

const defaultTrackMaterial: MaterialInput = { preset: "clear", blur: 0 };

function ProgressTrack({
  className,
  children,
  material = defaultTrackMaterial,
  color = "default",
  style,
  ...props
}: ProgressTrackProps) {
  const { size } = React.useContext(ProgressAppearanceContext);
  const {
    className: materialClassName,
    style: materialStyle,
    ...surfaceProps
  } = useMaterial(material, {
    ...progressSurfaceOptions,
    color,
  });
  const baseClassName = cn(
    materialClassName,
    "relative col-span-full w-full min-w-0 rounded-full",
    progressSizes[size],
  );
  return (
    <ProgressPrimitive.Track
      data-slot="progress-track"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      style={
        typeof style === "function"
          ? (state) => ({ ...materialStyle, ...style(state) })
          : { ...materialStyle, ...style }
      }
      {...mergeProps<"div">(surfaceProps, props)}
    >
      <div data-slot="progress-clip" className="h-full overflow-hidden rounded-[inherit]">
        {children === undefined ? <ProgressIndicator /> : children}
      </div>
    </ProgressPrimitive.Track>
  );
}

function ProgressIndicator({
  className,
  material,
  color,
  style,
  children,
  ...props
}: ProgressIndicatorProps) {
  const appearance = React.useContext(ProgressAppearanceContext);
  const { theme, mode } = useLumenTheme();
  const resolvedColor = color ?? appearance.color;
  const {
    className: materialClassName,
    style: materialStyle,
    ...surfaceProps
  } = useMaterial(material ?? controlMaterial("solid", resolvedColor, theme, mode), {
    ...progressSurfaceOptions,
    color: resolvedColor,
  });
  const baseClassName =
    "relative h-full overflow-hidden rounded-[inherit] transition-[width] duration-200 ease-out motion-reduce:transition-none";
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      data-color={resolvedColor}
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      style={
        typeof style === "function"
          ? (state) => ({ ...materialStyle, ...style(state) })
          : { ...materialStyle, ...style }
      }
      {...props}
    >
      <span
        {...surfaceProps}
        data-slot="progress-surface"
        className={cn(materialClassName, "pointer-events-none absolute inset-0 rounded-[inherit]")}
      >
        {children}
      </span>
      <span
        {...surfaceProps}
        aria-hidden="true"
        data-slot="progress-surface-secondary"
        className={cn(materialClassName, "pointer-events-none absolute inset-0 rounded-[inherit]")}
      />
    </ProgressPrimitive.Indicator>
  );
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
  const baseClassName = "col-start-1 min-w-0 text-sm leading-5 font-medium";
  return (
    <ProgressPrimitive.Label
      data-slot="progress-label"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  const baseClassName =
    "col-start-2 justify-self-end text-sm leading-5 text-muted-foreground tabular-nums";
  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

export const Progress = /* @__PURE__ */ Object.assign(ProgressRoot, {
  Track: ProgressTrack,
  Indicator: ProgressIndicator,
  Label: ProgressLabel,
  Value: ProgressValue,
  Circular: CircularProgress,
});

export type { ProgressSize } from "./progress/appearance";
export type { CircularProgressProps } from "./progress/circular";
