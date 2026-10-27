import { createContext, useContext, type ComponentProps, type CSSProperties } from "react";
import { Collapsible } from "@base-ui/react/collapsible";
import { mergeProps } from "@base-ui/react/merge-props";
import { CircleCheckIcon, CircleXIcon, InfoIcon, TriangleAlertIcon, XIcon } from "lucide-react";
import { cn } from "cn";
import {
  controlMaterial,
  useLumenTheme,
  useMaterial,
  type MaterialColor,
  type MaterialInput,
} from "../themes";
import { feedbackMaterial } from "./shared/feedback-material";
import styles from "./alert/alert.module.css";

export type AlertProps = Omit<ComponentProps<"div">, "color"> & {
  color?: MaterialColor;
  variant?: "soft" | "glass" | "solid";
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
  variant = "soft",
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
  } = useMaterial(material ?? feedbackMaterial(variant, color, theme, mode), {
    color: material ? color : undefined,
    colorTone: "subtle",
    surface: "control",
    shadow: banner || variant === "soft" ? "none" : "sm",
    interactive: false,
  });
  const accent =
    variant === "solid" && !material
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
            className={cn(surfaceClassName, styles.surface, className)}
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
      className={cn(styles.icon, className)}
    >
      {children === undefined ? <Icon /> : children}
    </span>
  );
}
function AlertContent({ className, ...props }: AlertContentProps) {
  return <div {...props} data-slot="alert-content" className={cn(styles.content, className)} />;
}
function AlertTitle({ className, ...props }: AlertTitleProps) {
  return <div {...props} data-slot="alert-title" className={cn(styles.title, className)} />;
}
function AlertDescription({ className, ...props }: AlertDescriptionProps) {
  return (
    <div {...props} data-slot="alert-description" className={cn(styles.description, className)} />
  );
}
function AlertActions({ className, placement = "below", ...props }: AlertActionsProps) {
  return (
    <div
      {...props}
      data-slot="alert-actions"
      data-placement={placement}
      className={cn(styles.actions, className)}
    />
  );
}
function AlertClose({ className, children, ...props }: AlertCloseProps) {
  return (
    <Collapsible.Trigger
      {...props}
      data-slot="alert-close"
      className={
        typeof className === "function"
          ? (state) => cn(styles.close, className(state))
          : cn(styles.close, className)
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
