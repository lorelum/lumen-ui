import * as React from "react";
import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { cn } from "cn";
import {
  controlMaterial,
  resolveMaterial,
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

/** 实色与不确定旋转圆弧直接由 SVG 描边绘制，避免动态遮罩闪烁；静态玻璃轨道保留材质表面并补齐 360° 轮廓。 */
function Ring({
  diameter,
  thickness,
  percentage,
  material,
  color,
  indeterminate,
  slot,
}: RingProps) {
  const { theme, mode, materialMode } = useLumenTheme();
  const maskId = `progress-ring-${React.useId().replace(/:/g, "")}`;
  const resolved = resolveMaterial(material, theme, mode, color, undefined, materialMode);
  const surface = useMaterial(material, { ...progressSurfaceOptions, color });
  const radius = Math.max(1, (diameter - thickness) / 2 - 0.5);
  const center = diameter / 2;
  const isOpaque = resolved.transmission === 0 && resolved.blur === 0;
  const isTrack = slot === "circular-progress-track";

  if (isOpaque || (indeterminate && resolved.transmission < 100)) {
    const strokeColor = isOpaque
      ? "var(--lumen-tint)"
      : "color-mix(in srgb, var(--lumen-tint) calc(var(--lumen-fill) * 100%), transparent)";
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
          <circle
            data-slot="circular-progress-arc"
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth={thickness}
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="100 100"
            strokeDashoffset={100 - percentage}
            transform={`rotate(-90 ${center} ${center})`}
            className="transition-[stroke-dashoffset] duration-200 ease-out motion-reduce:transition-none"
            visibility={percentage === 0 ? "hidden" : undefined}
          />
        </svg>
      </div>
    );
  }

  const outerRimRadius = radius + thickness / 2 - 0.375;
  const innerRimRadius = Math.max(0.5, radius - thickness / 2 + 0.375);

  return (
    <div
      data-slot={slot}
      data-indeterminate={indeterminate || undefined}
      className="pointer-events-none absolute inset-0"
      style={surface.style}
    >
      <div
        {...surface}
        data-slot="circular-progress-surface"
        className={cn(surface.className, "absolute inset-0 rounded-full")}
        style={{ ...surface.style, maskImage: `url(#${maskId})`, maskMode: "alpha" }}
      />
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
        {isTrack && resolved.highlight > 0 && (
          <>
            <circle
              cx={center}
              cy={center}
              r={radius}
              fill="none"
              stroke="color-mix(in srgb, color-mix(in srgb, var(--lumen-edge-tint) var(--lumen-edge-tint-strength), var(--lumen-ink)) calc(var(--lumen-highlight) * 14%), transparent)"
              strokeWidth={thickness}
            />
            <circle
              cx={center}
              cy={center}
              r={outerRimRadius}
              fill="none"
              stroke="color-mix(in srgb, color-mix(in srgb, var(--lumen-edge-tint) var(--lumen-edge-tint-strength), var(--lumen-ink)) calc(var(--lumen-highlight) * 22%), transparent)"
              strokeWidth={0.75}
            />
            {innerRimRadius > 1 && (
              <circle
                cx={center}
                cy={center}
                r={innerRimRadius}
                fill="none"
                stroke="color-mix(in srgb, color-mix(in srgb, var(--lumen-edge-tint) var(--lumen-edge-tint-strength), var(--lumen-ink)) calc(var(--lumen-highlight) * 18%), transparent)"
                strokeWidth={0.75}
              />
            )}
          </>
        )}
      </svg>
    </div>
  );
}

const defaultTrackMaterial: MaterialInput = { preset: "clear", blur: 0 };

export function CircularProgress({
  size = "default",
  speed = 1,
  thickness,
  color = "primary",
  showValue = false,
  material,
  trackMaterial = defaultTrackMaterial,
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
