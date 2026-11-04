"use client";

import { useSurfaceMaterial } from "./shared/use-surface-material";

import { useEffect, useRef, type CSSProperties } from "react";
import { useDirection } from "@base-ui/react/direction-provider";
import { ScrollArea as Primitive } from "@base-ui/react/scroll-area";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { type MaterialInput } from "../themes";
import styles from "./scroll-area/scroll-area.module.css";

export type ScrollAreaProps = Primitive.Root.Props & {
  material?: MaterialInput;
  edgeFade?: boolean;
  edgeFadeSize?: number | string;
};
export type ScrollAreaViewportProps = Primitive.Viewport.Props;
export type ScrollAreaContentProps = Primitive.Content.Props;
export type ScrollAreaScrollbarProps = Primitive.Scrollbar.Props;
export type ScrollAreaThumbProps = Primitive.Thumb.Props;
export type ScrollAreaCornerProps = Primitive.Corner.Props;

function classes<State>(base: string, value?: string | ((state: State) => string | undefined)) {
  return typeof value === "function" ? (state: State) => cn(base, value(state)) : cn(base, value);
}

function ScrollAreaRoot({
  material,
  edgeFade = false,
  edgeFadeSize = 32,
  className,
  style,
  ...props
}: ScrollAreaProps) {
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const {
    className: surfaceClass,
    style: surfaceStyle,
    ...surface
  } = useSurfaceMaterial(material, {
    interactive: false,
    shadow: material ? "sm" : "none",
  });
  const rootStyle = {
    ...surfaceStyle,
    "--lumen-scroll-area-fade-size":
      typeof edgeFadeSize === "number" ? `${edgeFadeSize}px` : edgeFadeSize,
  } as CSSProperties;
  return (
    <Primitive.Root
      {...mergeProps<"div">(
        surface,
        {
          onScrollCapture(event) {
            const target = event.target;
            const root = event.currentTarget;
            if (
              !(target instanceof HTMLElement) ||
              !target.hasAttribute("data-lumen-custom-scrollbar") ||
              target.closest("[data-lumen-scroll-area-root]") !== root
            )
              return;
            clearTimeout(timer.current);
            root.setAttribute("data-scroll-active", "");
            const value = getComputedStyle(root).getPropertyValue("--scrollbar-hide-delay").trim();
            const delay = Number.parseFloat(value) * (value.endsWith("ms") ? 1 : 1000);
            timer.current = setTimeout(() => root.removeAttribute("data-scroll-active"), delay);
          },
        },
        props,
      )}
      data-slot="scroll-area"
      data-lumen-scroll-area-root=""
      data-edge-fade={edgeFade || undefined}
      className={classes(cn(styles.root, surfaceClass), className)}
      style={
        typeof style === "function"
          ? (state) => ({ ...rootStyle, ...style(state) })
          : { ...rootStyle, ...style }
      }
    />
  );
}

function ScrollAreaViewport({ className, ...props }: ScrollAreaViewportProps) {
  const direction = useDirection();
  return (
    <Primitive.Viewport
      {...props}
      data-slot="scroll-area-viewport"
      data-scroll-direction={direction}
      data-lumen-custom-scrollbar=""
      className={classes(styles.viewport, className)}
    />
  );
}

function ScrollAreaContent(props: ScrollAreaContentProps) {
  return <Primitive.Content {...props} data-slot="scroll-area-content" />;
}

function ScrollAreaScrollbar({ className, children, ...props }: ScrollAreaScrollbarProps) {
  return (
    <Primitive.Scrollbar
      {...props}
      data-slot="scroll-area-scrollbar"
      className={classes(styles.scrollbar, className)}
    >
      {children === undefined ? <ScrollAreaThumb /> : children}
    </Primitive.Scrollbar>
  );
}

function ScrollAreaThumb({ className, ...props }: ScrollAreaThumbProps) {
  return (
    <Primitive.Thumb
      {...props}
      data-slot="scroll-area-thumb"
      className={classes(styles.thumb, className)}
    />
  );
}

function ScrollAreaCorner({ className, ...props }: ScrollAreaCornerProps) {
  return (
    <Primitive.Corner
      {...props}
      data-slot="scroll-area-corner"
      className={classes(styles.corner, className)}
    />
  );
}

export const ScrollArea = /* @__PURE__ */ Object.assign(ScrollAreaRoot, {
  Viewport: ScrollAreaViewport,
  Content: ScrollAreaContent,
  Scrollbar: ScrollAreaScrollbar,
  Thumb: ScrollAreaThumb,
  Corner: ScrollAreaCorner,
});
