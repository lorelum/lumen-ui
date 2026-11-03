"use client";

import { createContext, useContext, type ComponentProps } from "react";
import { cn } from "cn";
import { controlMaterial, useLumenTheme } from "../themes";
import { Progress, type ProgressProps, type CircularProgressProps } from "./progress";
import { Tooltip } from "./tooltip";

export type TokenCounterBreakdown = { input?: number; output?: number; cachedInput?: number };
export type TokenCounterProps = ComponentProps<"div"> & {
  value: number;
  limit?: number;
  variant?: "text" | "bar" | "circular";
  estimated?: boolean;
  breakdown?: TokenCounterBreakdown;
  warningThreshold?: number;
  locale?: Intl.LocalesArgument;
  numberFormat?: Intl.NumberFormatOptions;
};
export type TokenCounterValueProps = ComponentProps<"span">;
export type TokenCounterRemainingProps = ComponentProps<"span">;
export type TokenCounterMeterProps = Omit<
  ProgressProps,
  "value" | "min" | "max" | "color" | "children" | "getAriaValueText"
>;
export type TokenCounterCircularProps = Omit<
  CircularProgressProps,
  "value" | "min" | "max" | "color" | "children" | "getAriaValueText" | "showValue"
>;

type CounterContext = {
  value: number;
  limit: number | undefined;
  estimated: boolean;
  state: "normal" | "warning" | "full" | "exceeded";
  ink: string;
  format: Intl.NumberFormat;
  percentage: string | undefined;
  summary: string;
  remaining: string;
};
const Context = createContext<CounterContext | null>(null);
function useCounter() {
  const context = useContext(Context);
  if (!context) throw new Error("TokenCounter parts must be used within TokenCounter.");
  return context;
}

const breakdownLabels = { input: "输入", output: "输出", cachedInput: "其中缓存输入" } as const;

function TokenCounterRoot({
  value,
  limit,
  variant = "circular",
  estimated = false,
  breakdown,
  warningThreshold = 0.8,
  locale = "zh-CN",
  numberFormat,
  children,
  className,
  style,
  ...props
}: TokenCounterProps) {
  const { theme, mode } = useLumenTheme();
  const counts = [value, limit, ...Object.values(breakdown ?? {})];
  if (counts.some((count) => count !== undefined && (!Number.isSafeInteger(count) || count < 0))) {
    throw new RangeError("TokenCounter counts must be non-negative safe integers.");
  }
  if (!Number.isFinite(warningThreshold) || warningThreshold < 0 || warningThreshold > 1) {
    throw new RangeError("TokenCounter warningThreshold must be between 0 and 1.");
  }
  const format = new Intl.NumberFormat(locale, {
    notation: "compact",
    maximumFractionDigits: 1,
    ...numberFormat,
  });
  const exact = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
  const state =
    limit === undefined
      ? "normal"
      : value > limit
        ? "exceeded"
        : value === limit
          ? "full"
          : value >= limit * warningThreshold
            ? "warning"
            : "normal";
  const color = state === "exceeded" ? "danger" : state === "normal" ? "default" : "warning";
  const ink =
    color === "default"
      ? "var(--muted-foreground)"
      : controlMaterial("flat", color, theme, mode).foreground!;
  const percentage =
    limit !== undefined && limit > 0
      ? new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 }).format(
          value / limit,
        )
      : undefined;
  const remaining =
    limit === undefined
      ? "上限未知"
      : value > limit
        ? `超出 ${exact.format(value - limit)} tokens`
        : `剩余 ${exact.format(limit - value)} tokens`;
  const status = state === "warning" ? "接近上限" : state === "full" ? "已达上限" : "";
  const summary = `${estimated ? "估算" : "实测"}用量 ${exact.format(value)} tokens${limit === undefined ? "，上限未知" : `，上限 ${exact.format(limit)} tokens，${remaining}`}${status ? `，${status}` : ""}。`;
  return (
    <Context
      value={{ value, limit, estimated, state, ink, format, percentage, summary, remaining }}
    >
      <Tooltip>
        <Tooltip.Trigger
          render={
            <div
              {...props}
              tabIndex={props.tabIndex ?? 0}
              aria-label={props["aria-label"] ?? summary}
              data-slot="token-counter"
              data-state={state}
              data-variant={variant}
              data-estimated={estimated || undefined}
              className={cn(
                "inline-flex min-w-0 max-w-full rounded-sm text-xs leading-5 tabular-nums outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring/50",
                variant === "bar" ? "w-64 flex-col items-stretch gap-2" : "items-center gap-2",
                className,
              )}
              style={{ color: ink, ...style }}
            />
          }
        >
          {children === undefined ? (
            variant === "bar" ? (
              <>
                <div className="flex items-center justify-between gap-4">
                  <TokenCounterValue />
                  {percentage && (
                    <span className="font-medium">
                      {estimated ? "≈ " : ""}
                      {percentage}
                    </span>
                  )}
                </div>
                <TokenCounterMeter />
                <TokenCounterRemaining />
              </>
            ) : variant === "circular" && percentage ? (
              <>
                <TokenCounterCircular />
                <span className="font-medium">
                  {estimated ? "≈ " : ""}
                  {percentage}
                </span>
              </>
            ) : (
              <TokenCounterValue />
            )
          ) : (
            children
          )}
        </Tooltip.Trigger>
        <Tooltip.Content showArrow={false}>
          <div className="grid min-w-52 gap-3 py-1 text-xs leading-5">
            <div className="flex items-center justify-between gap-6">
              <span className="font-medium">Token 用量</span>
              <span className="text-muted-foreground">{estimated ? "估算" : "实测"}</span>
            </div>
            <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 tabular-nums">
              <dt className="text-muted-foreground">已使用</dt>
              <dd>{exact.format(value)}</dd>
              <dt className="text-muted-foreground">上限</dt>
              <dd>{limit === undefined ? "未知" : exact.format(limit)}</dd>
              {limit !== undefined && (
                <>
                  <dt className="text-muted-foreground">{value > limit ? "超出" : "剩余"}</dt>
                  <dd>{exact.format(Math.abs(limit - value))}</dd>
                </>
              )}
              {percentage && (
                <>
                  <dt className="text-muted-foreground">使用比例</dt>
                  <dd>{percentage}</dd>
                </>
              )}
            </dl>
            {breakdown && Object.values(breakdown).some((count) => count !== undefined) && (
              <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 tabular-nums">
                {Object.entries(breakdownLabels).map(([key, label]) => {
                  const count = breakdown[key as keyof TokenCounterBreakdown];
                  return count === undefined ? null : (
                    <div key={key} className="contents">
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd>{exact.format(count)}</dd>
                    </div>
                  );
                })}
              </dl>
            )}
            {(status || state === "exceeded") && (
              <p style={{ color: ink }}>{state === "exceeded" ? remaining : status}</p>
            )}
          </div>
        </Tooltip.Content>
      </Tooltip>
    </Context>
  );
}

function TokenCounterValue({ children, className, ...props }: TokenCounterValueProps) {
  const { value, limit, estimated, format, state } = useCounter();
  return (
    <span
      {...props}
      data-slot="token-counter-value"
      className={cn("inline-flex min-w-0 items-baseline gap-1 whitespace-nowrap", className)}
    >
      {children === undefined ? (
        <>
          <span className={cn("font-medium", state === "normal" && "text-foreground")}>
            {estimated ? "≈ " : ""}
            {format.format(value)}
          </span>
          {limit !== undefined && (
            <span className="text-muted-foreground">/ {format.format(limit)}</span>
          )}
          <span className="text-muted-foreground">tokens</span>
        </>
      ) : (
        children
      )}
    </span>
  );
}

function TokenCounterRemaining({ children, className, ...props }: TokenCounterRemainingProps) {
  const { remaining, estimated, state } = useCounter();
  return (
    <span
      {...props}
      data-slot="token-counter-remaining"
      className={cn("text-xs tabular-nums", className)}
    >
      {children === undefined ? (
        <>
          {estimated ? "估算 · " : ""}
          {remaining}
          {state === "warning" ? " · 接近上限" : state === "full" ? " · 已达上限" : ""}
        </>
      ) : (
        children
      )}
    </span>
  );
}

function TokenCounterMeter(props: TokenCounterMeterProps) {
  const { value, limit, ink, summary } = useCounter();
  if (limit === undefined || limit === 0) return null;
  return (
    <Progress
      size="sm"
      aria-label="Token 预算使用量"
      {...props}
      value={Math.min(value, limit)}
      max={limit}
      color={ink}
      getAriaValueText={() => summary}
    >
      <Progress.Track material={{ ...controlMaterial("flat"), tint: "var(--accent)" }}>
        <Progress.Indicator material={{ ...controlMaterial("flat"), tint: ink }} />
      </Progress.Track>
    </Progress>
  );
}

function TokenCounterCircular({
  size = "sm",
  material,
  trackMaterial,
  style,
  ...props
}: TokenCounterCircularProps) {
  const { value, limit, ink, summary } = useCounter();
  if (limit === undefined || limit === 0) return null;
  return (
    <Progress.Circular
      size={size}
      style={
        typeof style === "function"
          ? (state) => ({ ...(size === "sm" && { width: 18, height: 18 }), ...style(state) })
          : { ...(size === "sm" && { width: 18, height: 18 }), ...style }
      }
      aria-label="Token 预算使用量"
      {...props}
      value={Math.min(value, limit)}
      max={limit}
      color={ink}
      getAriaValueText={() => summary}
      material={material ?? { ...controlMaterial("flat"), tint: ink }}
      trackMaterial={trackMaterial ?? { ...controlMaterial("flat"), tint: "var(--accent)" }}
    />
  );
}

export const TokenCounter = Object.assign(TokenCounterRoot, {
  Value: TokenCounterValue,
  Remaining: TokenCounterRemaining,
  Meter: TokenCounterMeter,
  Circular: TokenCounterCircular,
});
