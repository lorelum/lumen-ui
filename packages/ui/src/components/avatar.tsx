import { useSurfaceMaterial } from "./shared/use-surface-material";
import * as React from "react";
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { mergeProps } from "@base-ui/react/merge-props";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { controlMaterial, useLumenTheme, type MaterialInput } from "../themes";
import AvatarArtwork from "./avatar/artwork";

const avatarAppearance = cva("", {
  variants: {
    size: {
      sm: "[--avatar-size:1.5rem] [--avatar-font-size:0.625rem] [--avatar-status-size:0.5rem]",
      default: "[--avatar-size:2rem] [--avatar-font-size:0.75rem] [--avatar-status-size:0.625rem]",
      lg: "[--avatar-size:2.5rem] [--avatar-font-size:0.875rem] [--avatar-status-size:0.75rem]",
      xl: "[--avatar-size:3.5rem] [--avatar-font-size:1rem] [--avatar-status-size:0.875rem]",
    },
    shape: {
      circle: "[--avatar-radius:999px]",
      rounded: "[--avatar-radius:calc(var(--radius)*0.5)]",
    },
  },
});
type AvatarAppearance = VariantProps<typeof avatarAppearance>;
type AvatarColor =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | NonNullable<React.CSSProperties["color"]>;
type AvatarProps = Omit<AvatarPrimitive.Root.Props, "color"> &
  AvatarAppearance & {
    color?: AvatarColor;
    material?: MaterialInput;
  };

function AvatarRoot({
  className,
  material,
  style,
  size,
  shape,
  color = "default",
  ...props
}: AvatarProps) {
  const { theme, mode } = useLumenTheme();
  const artworkColor = controlMaterial(
    "solid",
    color === "default" ? "primary" : color,
    theme,
    mode,
  ).tint;
  const {
    className: materialClassName,
    style: materialStyle,
    ...surfaceProps
  } = useSurfaceMaterial(material ?? controlMaterial("glass", color, theme, mode), {
    shadow: "sm",
    color: material ? color : undefined,
    interactive: false,
  });
  const rootClasses = cn(
    "group/avatar relative inline-flex size-[var(--avatar-size,2rem)] shrink-0 rounded-[var(--avatar-radius,999px)] text-[length:var(--avatar-font-size,0.75rem)] font-medium select-none",
    avatarAppearance({ size, shape }),
  );
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-lumen-action="auto"
      data-size={size}
      data-shape={shape}
      data-color={color}
      className={
        typeof className === "function"
          ? (state) => cn(materialClassName, rootClasses, className(state))
          : cn(materialClassName, rootClasses, className)
      }
      style={
        typeof style === "function"
          ? (state) => ({
              ...materialStyle,
              "--avatar-artwork-color": artworkColor,
              ...style(state),
            })
          : ({
              ...materialStyle,
              "--avatar-artwork-color": artworkColor,
              ...style,
            } as React.CSSProperties)
      }
      {...mergeProps<"span">(surfaceProps, props)}
    />
  );
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  const base = "aspect-square size-full rounded-[inherit] object-cover";
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={
        typeof className === "function"
          ? (state) => cn(base, className(state))
          : cn(base, className)
      }
      {...props}
    />
  );
}

function AvatarFallback({ className, ...props }: AvatarPrimitive.Fallback.Props) {
  const base =
    "flex size-full items-center justify-center rounded-[inherit] text-inherit [&>svg:not([data-slot=avatar-artwork])]:size-[50%] [&>svg]:shrink-0";
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={
        typeof className === "function"
          ? (state) => cn(base, className(state))
          : cn(base, className)
      }
      {...props}
    />
  );
}

const avatarStatuses = {
  online: { label: "在线", className: "bg-success text-success-foreground" },
  offline: { label: "离线", className: "bg-muted-foreground text-background" },
  busy: { label: "忙碌", className: "bg-destructive text-destructive-foreground" },
  away: { label: "离开", className: "bg-warning text-warning-foreground" },
} as const;
type AvatarBadgeProps = React.ComponentProps<"span"> & {
  status?: keyof typeof avatarStatuses;
  label?: string;
};
function AvatarBadge({ className, status = "online", label, ...props }: AvatarBadgeProps) {
  return (
    <span
      role="img"
      aria-label={label ?? avatarStatuses[status].label}
      data-slot="avatar-badge"
      data-status={status}
      className={cn(
        "pointer-events-none absolute right-0 bottom-0 z-10 inline-flex size-[var(--avatar-status-size,0.625rem)] items-center justify-center rounded-full outline-2 outline-background select-none [&>svg]:size-[70%]",
        avatarStatuses[status].className,
        className,
      )}
      {...props}
    />
  );
}

type AvatarGroupProps = React.ComponentProps<"div"> & AvatarAppearance;
function AvatarGroup({
  className,
  size = "default",
  shape = "circle",
  ...props
}: AvatarGroupProps) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "isolate flex items-center [&>*+*]:-ml-2 [&>*:focus-within]:z-10",
        avatarAppearance({ size, shape }),
        className,
      )}
      {...props}
    />
  );
}

function AvatarGroupCount({ children, ...props }: AvatarProps) {
  return (
    <AvatarRoot data-slot="avatar-group-count" {...props}>
      <AvatarFallback>{children}</AvatarFallback>
    </AvatarRoot>
  );
}

export const Avatar = /* @__PURE__ */ Object.assign(AvatarRoot, {
  Image: AvatarImage,
  Fallback: AvatarFallback,
  Group: AvatarGroup,
  GroupCount: AvatarGroupCount,
  Badge: AvatarBadge,
  Artwork: AvatarArtwork,
});

export type { AvatarProps, AvatarColor, AvatarGroupProps, AvatarBadgeProps };

export type { AvatarArtworkProps } from "./avatar/artwork";
