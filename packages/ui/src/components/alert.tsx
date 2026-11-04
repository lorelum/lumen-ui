import { useSurfaceMaterial } from "./shared/use-surface-material";
import { createContext, useContext, type ComponentProps, type CSSProperties } from "react";
import { Collapsible } from "@base-ui/react/collapsible";
import { mergeProps } from "@base-ui/react/merge-props";
import { CircleCheckIcon, CircleXIcon, InfoIcon, TriangleAlertIcon, XIcon } from "lucide-react";
import { cn } from "cn";
import { controlMaterial, useLumenTheme, type MaterialColor, type MaterialInput } from "../themes";
import { feedbackMaterial } from "./shared/feedback-material";
import styles from "./alert/alert.module.css";

export type AlertProps = Omit<ComponentProps<"div">, "color"> & {
  color?: MaterialColor;
  variant?: "panel" | "soft" | "glass" | "solid";
  size?: "sm" | "default" | "lg";
  banner?: boolean;
  material?: MaterialInput;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: Collapsible.Root.Props["onOpenChange"];
};
export type AlertIconProps = ComponentProps<"span">;
export type AlertContentProps = ComponentProps<"div">;
export type AlertTitleProps = ComponentProps<"div">;
export type AlertDescriptionProps = ComponentProps<"div">;
export type AlertActionsProps = ComponentProps<"div"> & { placement?: "below" | "end" };
export type AlertCloseProps = Omit<Collapsible.Trigger.Props, "aria-label"> & {
  "aria-label": string;
};

const AlertContext = createContext<MaterialColor>("default");

function AlertRoot({
  color = "default",
  variant = "panel",
  size = "default",
  banner = false,
  material,
  open,
  defaultOpen = true,
  onOpenChange,
  role = "note",
  className,
  style,
  children,
  ...props
}: AlertProps) {
  const { theme, mode } = useLumenTheme();
  const {
    className: surfaceClassName,
    style: surfaceStyle,
    ...surface
  } = useSurfaceMaterial(material ?? feedbackMaterial(variant, color, theme, mode), {
    color: material ? color : undefined,
    colorTone: "subtle",
    shadow: banner || variant === "soft" ? "none" : "sm",
    interactive: false,
  });
  const accent =
    variant === "solid" || material
      ? "currentColor"
      : controlMaterial("flat", color, theme, mode).foreground;
  return (
    <AlertContext value={color}>
      <Collapsible.Root
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={onOpenChange}
        className="contents"
      >
        <Collapsible.Panel className={styles.presence}>
          <div
            {...mergeProps<"div">(surface, props)}
            role={role}
            data-slot="alert"
            data-color={color}
            data-variant={variant}
            data-size={size}
            data-banner={banner || undefined}
            className={cn(
              surfaceClassName,
              "@container/alert group/alert relative flex w-full min-w-0 flex-wrap items-start gap-x-3 gap-y-3 rounded-2xl px-4 py-3.5 text-sm/6 [--alert-icon-size:1.25rem] [--alert-gap:0.75rem] [--alert-leading:0px] has-[>[data-slot=alert-icon]]:[--alert-leading:calc(var(--alert-icon-size)+var(--alert-gap))]",
              "data-[size=sm]:gap-x-2.5 data-[size=sm]:rounded-xl data-[size=sm]:px-4 data-[size=sm]:py-2.5 data-[size=sm]:[--alert-icon-size:1rem] data-[size=sm]:[--alert-gap:0.625rem]",
              "data-[size=lg]:gap-x-4 data-[size=lg]:px-5 data-[size=lg]:py-5 data-[size=lg]:[--alert-gap:1rem] data-banner:rounded-none data-[size=sm]:data-banner:rounded-none",
              className,
            )}
            style={{ ...surfaceStyle, "--alert-accent": accent, ...style } as CSSProperties}
          >
            {children}
          </div>
        </Collapsible.Panel>
      </Collapsible.Root>
    </AlertContext>
  );
}

function AlertIcon({ className, children, ...props }: AlertIconProps) {
  const color = useContext(AlertContext);
  const Icon =
    color === "success"
      ? CircleCheckIcon
      : color === "warning"
        ? TriangleAlertIcon
        : color === "danger"
          ? CircleXIcon
          : InfoIcon;
  return (
    <span
      aria-hidden="true"
      {...props}
      data-slot="alert-icon"
      className={cn(
        "mt-0.5 inline-flex size-(--alert-icon-size) shrink-0 items-center justify-center text-(--alert-accent) group-data-[size=sm]/alert:mt-1 [&_svg]:size-full [&_svg]:shrink-0",
        className,
      )}
    >
      {children === undefined ? <Icon /> : children}
    </span>
  );
}
function AlertContent({ className, ...props }: AlertContentProps) {
  return <div {...props} data-slot="alert-content" className={cn("min-w-0 flex-1", className)} />;
}
function AlertTitle({ className, ...props }: AlertTitleProps) {
  return (
    <div
      {...props}
      data-slot="alert-title"
      className={cn(
        "text-sm/6 font-medium text-(--alert-accent) [overflow-wrap:anywhere]",
        className,
      )}
    />
  );
}
function AlertDescription({ className, ...props }: AlertDescriptionProps) {
  return (
    <div
      {...props}
      data-slot="alert-description"
      className={cn(
        "text-sm/6 opacity-80 [overflow-wrap:anywhere] [&_a]:underline [&_a]:underline-offset-4 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_ol]:mt-2 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5",
        className,
      )}
    />
  );
}
function AlertActions({ className, placement = "below", ...props }: AlertActionsProps) {
  return (
    <div
      {...props}
      data-slot="alert-actions"
      data-placement={placement}
      className={cn(
        "flex flex-wrap items-center gap-2 pt-3",
        placement === "end" &&
          "-mt-1 shrink-0 pt-0 @max-[28rem]/alert:order-1 @max-[28rem]/alert:mt-0 @max-[28rem]/alert:ml-(--alert-leading) @max-[28rem]/alert:basis-[calc(100%-var(--alert-leading))]",
        className,
      )}
    />
  );
}
function AlertClose({ className, children, ...props }: AlertCloseProps) {
  const closeClassName =
    "-mt-0.5 -mr-1 group-data-[size=sm]/alert:-my-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-lg border-0 bg-transparent p-1 text-current opacity-60 transition-[background-color,opacity] hover:bg-accent hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:pointer-events-none disabled:opacity-30 motion-reduce:transition-none [&_svg]:size-4";
  return (
    <Collapsible.Trigger
      {...props}
      data-slot="alert-close"
      data-lumen-action=""
      className={
        typeof className === "function"
          ? (state) => cn(closeClassName, className(state))
          : cn(closeClassName, className)
      }
    >
      {children ?? <XIcon aria-hidden="true" />}
    </Collapsible.Trigger>
  );
}
export const Alert = /* @__PURE__ */ Object.assign(AlertRoot, {
  Icon: AlertIcon,
  Content: AlertContent,
  Title: AlertTitle,
  Description: AlertDescription,
  Actions: AlertActions,
  Close: AlertClose,
});
