import * as React from "react";
import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { cn } from "cn";
import {
  controlMaterial,
  useLumenTheme,
  useMaterial,
  type MaterialColor,
  type MaterialInput,
} from "../../themes";
import { progressSurfaceOptions, progressMotionStyle, type ProgressSize } from "./appearance";

const sizes = {
  sm: { diameter: 40, thickness: 4 },
  default: { diameter: 64, thickness: 5 },
  lg: { diameter: 96, thickness: 7 },
};

export type CircularProgressProps = Omit<ProgressPrimitive.Root.Props, "color" | "children"> & {
  size?: ProgressSize;
  speed?: number;
  thickness?: number;
  color?: MaterialColor;
  showValue?: boolean;
  material?: MaterialInput;
  trackMaterial?: MaterialInput;
  trackColor?: MaterialColor;
  children?: React.ReactNode | ProgressPrimitive.Value.Props["children"];
};

type RingProps = {
  diameter: number;
  thickness: number;
  percentage: number;
  material: MaterialInput;
  color: MaterialColor;
  indeterminate?: boolean;
  slot: string;
};

/** SVG 只定义圆弧轮廓，表面仍由共享材质渲染。 */
function Ring({
  diameter,
  thickness,
  percentage,
  material,
  color,
  indeterminate,
  slot,
}: RingProps) {
  const maskId = `progress-ring-${React.useId().replace(/:/g, "")}`;
  const surface = useMaterial(material, { ...progressSurfaceOptions, color });
  const radius = (diameter - thickness) / 2;
  return (
    <div
      data-slot={slot}
      data-indeterminate={indeterminate || undefined}
      className="pointer-events-none absolute inset-0"
      style={surface.style}
    >
      <svg
        aria-hidden="true"
        className="absolute size-full overflow-visible"
        viewBox={`0 0 ${diameter} ${diameter}`}
      >
        <defs>
          <mask
            id={maskId}
            maskUnits="objectBoundingBox"
            maskContentUnits="objectBoundingBox"
            x="0"
            y="0"
            width="1"
            height="1"
            style={{ maskType: "alpha" }}
          >
            <circle
              data-slot="circular-progress-arc"
              cx={0.5}
              cy={0.5}
              r={radius / diameter}
              fill="none"
              stroke="white"
              strokeWidth={thickness / diameter}
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="100 100"
              strokeDashoffset={100 - percentage}
              transform="rotate(-90 0.5 0.5)"
              className="transition-[stroke-dashoffset] duration-200 ease-out motion-reduce:transition-none"
              visibility={percentage === 0 ? "hidden" : undefined}
            />
          </mask>
        </defs>
      </svg>
      <div
        {...surface}
        data-slot="circular-progress-surface"
        className={cn(surface.className, "absolute inset-0 rounded-full")}
        style={{ ...surface.style, maskImage: `url(#${maskId})`, maskMode: "alpha" }}
      />
    </div>
  );
}

export function CircularProgress({
  size = "default",
  speed = 1,
  thickness,
  color = "primary",
  showValue = false,
  material,
  trackMaterial = "clear",
  trackColor = "default",
  children,
  className,
  style,
  ...props
}: CircularProgressProps) {
  const { theme, mode } = useLumenTheme();
  const { diameter, thickness: defaultThickness } = sizes[size];
  const stroke = Math.min(diameter / 2, Math.max(1, thickness ?? defaultThickness));
  const baseClassName = cn(
    "relative inline-grid shrink-0 place-items-center align-middle font-medium tabular-nums",
    size === "sm" ? "text-[10px]" : size === "lg" ? "text-lg" : "text-sm",
  );
  const dimensions = { ...progressMotionStyle(speed), width: diameter, height: diameter };
  return (
    <ProgressPrimitive.Root
      data-slot="circular-progress"
      data-size={size}
      data-color={color}
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      style={
        typeof style === "function"
          ? (state) => ({ ...dimensions, ...style(state) })
          : { ...dimensions, ...style }
      }
      {...props}
    >
      <Ring
        slot="circular-progress-track"
        diameter={diameter}
        thickness={stroke}
        percentage={100}
        material={trackMaterial}
        color={trackColor}
      />
      <ProgressPrimitive.Indicator
        render={(indicatorProps, state) => {
          const indeterminate = state.status === "indeterminate";
          const percentage = indeterminate
            ? 25
            : Number.parseFloat(String(indicatorProps.style?.width ?? 0));
          return (
            <div
              {...indicatorProps}
              data-slot="circular-progress-indicator"
              className="pointer-events-none absolute inset-0"
              style={{ width: "100%", height: "100%" }}
            >
              <Ring
                slot="circular-progress-fill"
                diameter={diameter}
                thickness={stroke}
                percentage={percentage}
                indeterminate={indeterminate}
                material={material ?? controlMaterial("solid", color, theme, mode)}
                color={color}
              />
            </div>
          );
        }}
      />
      <span
        data-slot="circular-progress-content"
        className="relative grid place-items-center"
        style={{ maxWidth: diameter - stroke * 2 - 4 }}
      >
        {typeof children === "function" ? (
          <ProgressPrimitive.Value>{children}</ProgressPrimitive.Value>
        ) : children === undefined ? (
          showValue ? (
            <ProgressPrimitive.Value />
          ) : null
        ) : (
          children
        )}
      </span>
    </ProgressPrimitive.Root>
  );
}
