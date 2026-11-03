import { createContext, useContext, type ComponentProps } from "react";
import { cn } from "cn";
import { Badge, type BadgeProps } from "./badge";
import { Progress, type ProgressProps } from "./progress";
import { Tooltip } from "./tooltip";

export type TokenCounterProps = ComponentProps<"div"> & {
  value: number;
  limit?: number;
  estimated?: boolean;
  warningThreshold?: number;
  locale?: Intl.LocalesArgument;
  numberFormat?: Intl.NumberFormatOptions;
};
export type TokenCounterValueProps = Omit<BadgeProps, "children" | "color" | "variant">;
export type TokenCounterRemainingProps = ComponentProps<"span">;
export type TokenCounterMeterProps = Omit<
  ProgressProps,
  "value" | "min" | "max" | "color" | "children" | "getAriaValueText"
>;

type CounterContext = {
  value: number;
  limit: number | undefined;
  estimated: boolean;
  state: "normal" | "warning" | "full" | "exceeded";
  color: "default" | "warning" | "danger";
  format: Intl.NumberFormat;
  summary: string;
  remaining: string;
};
const Context = createContext<CounterContext | null>(null);
function useCounter() {
  const context = useContext(Context);
  if (!context) throw new Error("TokenCounter parts must be used within TokenCounter.");
  return context;
}

function TokenCounterRoot({
  value,
  limit,
  estimated = false,
  warningThreshold = 0.8,
  locale = "zh-CN",
  numberFormat,
  children,
  className,
  ...props
}: TokenCounterProps) {
  if (
    !Number.isSafeInteger(value) ||
    value < 0 ||
    (limit !== undefined && (!Number.isSafeInteger(limit) || limit < 0))
  ) {
    throw new RangeError("TokenCounter value and limit must be non-negative safe integers.");
  }
  if (!Number.isFinite(warningThreshold) || warningThreshold < 0 || warningThreshold > 1) {
    throw new RangeError("TokenCounter warningThreshold must be between 0 and 1.");
  }
  const format = new Intl.NumberFormat(locale, { maximumFractionDigits: 0, ...numberFormat });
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
  const remaining =
    limit === undefined
      ? "上限未知"
      : value > limit
        ? `超出 ${exact.format(value - limit)} tokens`
        : `剩余 ${exact.format(limit - value)} tokens`;
  const summary = `${estimated ? "估算" : "实测"}用量 ${exact.format(value)} tokens${limit === undefined ? "，上限未知" : `，上限 ${exact.format(limit)} tokens，${remaining}`}${state === "warning" ? "，接近上限" : state === "full" ? "，已达上限" : ""}。`;
  return (
    <Context value={{ value, limit, estimated, state, color, format, summary, remaining }}>
      <div
        {...props}
        data-slot="token-counter"
        data-state={state}
        data-estimated={estimated || undefined}
        className={cn("inline-flex min-w-0 flex-col items-start gap-2", className)}
      >
        {children === undefined ? <TokenCounterValue /> : children}
      </div>
    </Context>
  );
}

function TokenCounterValue(props: TokenCounterValueProps) {
  const { value, limit, estimated, color, format, summary } = useCounter();
  return (
    <Tooltip>
      <Tooltip.Trigger
        render={<Badge {...props} variant="flat" color={color} tabIndex={0} aria-label={summary} />}
      >
        {estimated ? "≈ " : ""}
        {format.format(value)}
        {limit === undefined ? "" : ` / ${format.format(limit)}`} tokens
      </Tooltip.Trigger>
      <Tooltip.Content>{summary}</Tooltip.Content>
    </Tooltip>
  );
}

function TokenCounterRemaining({ children, className, ...props }: TokenCounterRemainingProps) {
  const { remaining, estimated, state } = useCounter();
  return (
    <span
      {...props}
      data-slot="token-counter-remaining"
      className={cn("text-xs text-muted-foreground tabular-nums", className)}
    >
      {children === undefined ? (
        <>
          {estimated ? "估算：" : ""}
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
  const { value, limit, color, summary } = useCounter();
  if (limit === undefined || limit === 0) return null;
  return (
    <Progress
      size="sm"
      aria-label="Token 预算使用量"
      {...props}
      value={Math.min(value, limit)}
      max={limit}
      color={color === "default" ? "primary" : color}
      getAriaValueText={() => summary}
    />
  );
}

export const TokenCounter = Object.assign(TokenCounterRoot, {
  Value: TokenCounterValue,
  Remaining: TokenCounterRemaining,
  Meter: TokenCounterMeter,
});
