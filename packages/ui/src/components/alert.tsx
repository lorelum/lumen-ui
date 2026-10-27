import type { ComponentProps } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { useMaterial, type MaterialColor, type MaterialInput } from "../themes";

export type AlertProps = Omit<ComponentProps<"div">, "color"> & {
  color?: MaterialColor;
  material?: MaterialInput;
};
export type AlertIconProps = ComponentProps<"span">;
export type AlertContentProps = ComponentProps<"div">;
export type AlertTitleProps = ComponentProps<"div">;
export type AlertDescriptionProps = ComponentProps<"div">;
export type AlertActionsProps = ComponentProps<"div">;

const neutralPanel = {
  preset: "panel",
  tint: "var(--card)",
  foreground: "var(--card-foreground)",
  edgeTintStrength: 0,
} satisfies MaterialInput;

function AlertRoot({
  color = "default",
  material,
  role = "note",
  className,
  style,
  ...props
}: AlertProps) {
  const {
    className: surfaceClassName,
    style: surfaceStyle,
    ...surface
  } = useMaterial(material ?? (color === "default" ? neutralPanel : "panel"), {
    color,
    colorTone: "subtle",
    surface: "control",
    shadow: "sm",
    interactive: false,
  });
  return (
    <div
      {...mergeProps<"div">(surface, props)}
      role={role}
      data-slot="alert"
      data-color={color}
      className={cn(
        surfaceClassName,
        "flex w-full min-w-0 items-start gap-3 rounded-2xl p-4 text-sm",
        className,
      )}
      style={{ ...surfaceStyle, ...style }}
    />
  );
}

function AlertIcon({ className, ...props }: AlertIconProps) {
  return (
    <span
      aria-hidden="true"
      {...props}
      data-slot="alert-icon"
      className={cn(
        "flex size-5 shrink-0 items-center justify-center [&_svg]:size-5 [&_svg]:shrink-0",
        className,
      )}
    />
  );
}

function AlertContent({ className, ...props }: AlertContentProps) {
  return (
    <div
      {...props}
      data-slot="alert-content"
      className={cn("min-w-0 flex-1 space-y-1", className)}
    />
  );
}

function AlertTitle({ className, ...props }: AlertTitleProps) {
  return (
    <div
      {...props}
      data-slot="alert-title"
      className={cn("text-sm/5 font-medium [overflow-wrap:anywhere]", className)}
    />
  );
}

function AlertDescription({ className, ...props }: AlertDescriptionProps) {
  return (
    <div
      {...props}
      data-slot="alert-description"
      className={cn(
        "text-sm/relaxed opacity-75 [overflow-wrap:anywhere] [&_a]:underline [&_a]:underline-offset-4",
        className,
      )}
    />
  );
}

function AlertActions({ className, ...props }: AlertActionsProps) {
  return (
    <div
      {...props}
      data-slot="alert-actions"
      className={cn("flex flex-wrap items-center gap-2 pt-2", className)}
    />
  );
}

export const Alert = /* @__PURE__ */ Object.assign(AlertRoot, {
  Icon: AlertIcon,
  Content: AlertContent,
  Title: AlertTitle,
  Description: AlertDescription,
  Actions: AlertActions,
});
