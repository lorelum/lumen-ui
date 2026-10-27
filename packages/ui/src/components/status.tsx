import { createContext, useContext, type ComponentProps } from "react";
import { cn } from "cn";
import { CheckIcon, Clock3Icon, CircleAlertIcon, CircleSlashIcon } from "lucide-react";
import { resolveMaterialColor, useLumenTheme } from "../themes";
import { Badge, type BadgeProps, type BadgeColor } from "./badge";
import { Spinner } from "./spinner";

export type StatusState = "waiting" | "running" | "completed" | "failed" | "cancelled";
export type StatusProps = Omit<BadgeProps, "variant" | "dot"> & {
  state: StatusState;
  variant?: "glass" | "flat" | "clear";
};
export type StatusIndicatorProps = Omit<ComponentProps<"span">, "color"> & {
  color?: BadgeColor;
};
export type StatusLabelProps = ComponentProps<"span">;

const labels: Record<StatusState, string> = {
  waiting: "等待中",
  running: "运行中",
  completed: "已完成",
  failed: "失败",
  cancelled: "已取消",
};
const colors: Record<StatusState, BadgeColor> = {
  waiting: "default",
  running: "primary",
  completed: "success",
  failed: "danger",
  cancelled: "default",
};
const StatusContext = createContext<{ state: StatusState; color: BadgeColor } | null>(null);

function useStatusContext() {
  const context = useContext(StatusContext);
  if (!context) throw new Error("Status parts must be used within Status.");
  return context;
}

function StatusRoot({
  state,
  variant = "glass",
  color = "default",
  children,
  ...props
}: StatusProps) {
  return (
    <StatusContext.Provider value={{ state, color }}>
      <Badge
        role="status"
        aria-live="polite"
        aria-atomic="true"
        {...props}
        data-slot="status"
        data-state={state}
        variant={variant}
        color={color}
      >
        {children ?? (
          <>
            <StatusIndicator />
            <StatusLabel />
          </>
        )}
      </Badge>
    </StatusContext.Provider>
  );
}

function StatusIndicator({ color, children, className, style, ...props }: StatusIndicatorProps) {
  const context = useStatusContext();
  const { theme, mode } = useLumenTheme();
  const resolvedColor =
    color ?? (context.color === "default" ? colors[context.state] : context.color);
  const Icon = {
    waiting: Clock3Icon,
    completed: CheckIcon,
    failed: CircleAlertIcon,
    cancelled: CircleSlashIcon,
  }[context.state === "running" ? "waiting" : context.state];
  return (
    <span
      {...props}
      data-slot="status-indicator"
      aria-hidden="true"
      className={cn(
        "inline-flex size-(--badge-icon-size) shrink-0 items-center justify-center [&>svg]:size-full",
        className,
      )}
      style={{
        color:
          resolvedColor === "default"
            ? "currentColor"
            : resolveMaterialColor(resolvedColor, theme, mode),
        ...style,
      }}
    >
      {children ??
        (context.state === "running" ? (
          <Spinner color={resolvedColor} label={null} className="size-full" />
        ) : (
          <Icon />
        ))}
    </span>
  );
}

function StatusLabel({ children, className, ...props }: StatusLabelProps) {
  const { state } = useStatusContext();
  return (
    <span {...props} data-slot="status-label" className={cn("min-w-0", className)}>
      {children ?? labels[state]}
    </span>
  );
}

export const Status = Object.assign(StatusRoot, { Indicator: StatusIndicator, Label: StatusLabel });
