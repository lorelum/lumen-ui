import { useSurfaceMaterial } from "./shared/use-surface-material";
import type { ComponentProps } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { controlMaterial, useLumenTheme, type MaterialColor, type MaterialInput } from "../themes";

export type EmptyProps = ComponentProps<"div"> & {
  size?: "default" | "sm";
  material?: MaterialInput;
};

function EmptyRoot({ className, material, style, size = "default", ...props }: EmptyProps) {
  const {
    className: materialClassName,
    style: materialStyle,
    ...surfaceProps
  } = useSurfaceMaterial(material, {
    interactive: false,
    shadow: material ? "sm" : "none",
  });
  return (
    <div
      {...mergeProps<"div">(surfaceProps, props)}
      data-slot="empty"
      data-size={size}
      className={cn(
        materialClassName,
        "group/empty flex min-w-0 flex-col items-center justify-center gap-6 rounded-2xl px-6 py-10 text-center data-[size=sm]:gap-4 data-[size=sm]:p-5",
        !material && "text-foreground",
        className,
      )}
      style={{ ...materialStyle, ...style }}
    />
  );
}

function EmptyHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      data-slot="empty-header"
      className={cn("flex w-full max-w-sm flex-col items-center gap-2 text-balance", className)}
    />
  );
}

export type EmptyMediaProps = Omit<ComponentProps<"div">, "color"> & {
  variant?: "default" | "icon";
  material?: MaterialInput;
  color?: MaterialColor;
};

function EmptyMedia({
  className,
  style,
  variant = "default",
  color = "default",
  material,
  ...props
}: EmptyMediaProps) {
  const { theme, mode } = useLumenTheme();
  const effectiveMaterial =
    material ?? (variant === "icon" ? controlMaterial("glass", color, theme, mode) : undefined);
  const {
    className: materialClassName,
    style: materialStyle,
    ...surfaceProps
  } = useSurfaceMaterial(effectiveMaterial, {
    color,
    interactive: false,
    shadow: effectiveMaterial ? "sm" : "none",
  });
  return (
    <div
      {...mergeProps<"div">(surfaceProps, props)}
      data-slot="empty-media"
      data-variant={variant}
      className={cn(
        materialClassName,
        "mb-2 flex shrink-0 items-center justify-center rounded-2xl [&_svg]:pointer-events-none [&_svg]:shrink-0",
        variant === "icon" &&
          "size-12 [&_svg]:size-6 group-data-[size=sm]/empty:size-10 group-data-[size=sm]/empty:rounded-xl group-data-[size=sm]/empty:[&_svg]:size-5",
        className,
      )}
      style={{ ...materialStyle, ...style }}
    />
  );
}

function EmptyTitle({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      data-slot="empty-title"
      className={cn(
        "max-w-full text-base leading-snug font-medium tracking-tight [overflow-wrap:anywhere] group-data-[size=sm]/empty:text-sm",
        className,
      )}
    />
  );
}

function EmptyDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      {...props}
      data-slot="empty-description"
      className={cn(
        "m-0 max-w-full text-sm/relaxed text-muted-foreground [overflow-wrap:anywhere] [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-foreground",
        className,
      )}
    />
  );
}

function EmptyContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      data-slot="empty-content"
      className={cn("flex w-full max-w-sm min-w-0 flex-col items-center gap-3 text-sm", className)}
    />
  );
}

export const Empty = /* @__PURE__ */ Object.assign(EmptyRoot, {
  Header: EmptyHeader,
  Media: EmptyMedia,
  Title: EmptyTitle,
  Description: EmptyDescription,
  Content: EmptyContent,
});
