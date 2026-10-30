"use client";

import { useEffect, useRef } from "react";
import { ScrollArea as Primitive } from "@base-ui/react/scroll-area";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { useMaterial, type MaterialInput } from "../themes";
import styles from "./scroll-area/scroll-area.module.css";

export type ScrollAreaProps = Primitive.Root.Props & { material?: MaterialInput };
export type ScrollAreaViewportProps = Primitive.Viewport.Props;
export type ScrollAreaContentProps = Primitive.Content.Props;
export type ScrollAreaScrollbarProps = Primitive.Scrollbar.Props;
export type ScrollAreaThumbProps = Primitive.Thumb.Props;
export type ScrollAreaCornerProps = Primitive.Corner.Props;

function classes<State>(base: string, value?: string | ((state: State) => string | undefined)) {
  return typeof value === "function" ? (state: State) => cn(base, value(state)) : cn(base, value);
}

function ScrollAreaRoot({ material, className, style, ...props }: ScrollAreaProps) {
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const {
    className: surfaceClass,
    style: surfaceStyle,
    ...surface
  } = useMaterial(material, {
    interactive: false,
    surface: "control",
    shadow: material ? "sm" : "none",
  });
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
              target.dataset.slot !== "scroll-area-viewport" ||
              target.closest('[data-slot="scroll-area"]') !== root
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
      className={classes(cn(styles.root, surfaceClass), className)}
      style={
        typeof style === "function"
          ? (state) => ({ ...surfaceStyle, ...style(state) })
          : { ...surfaceStyle, ...style }
      }
    />
  );
}

function ScrollAreaViewport({ className, ...props }: ScrollAreaViewportProps) {
  return (
    <Primitive.Viewport
      {...props}
      data-slot="scroll-area-viewport"
      data-lumen-custom-scrollbar=""
      className={classes(styles.viewport, className)}
    />
  );
}

function ScrollAreaContent({ className, ...props }: ScrollAreaContentProps) {
  return (
    <Primitive.Content
      {...props}
      data-slot="scroll-area-content"
      className={classes(styles.content, className)}
    />
  );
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
