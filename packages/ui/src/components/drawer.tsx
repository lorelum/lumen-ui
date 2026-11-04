"use client";

import { useSurfaceMaterial } from "./shared/use-surface-material";

import * as React from "react";
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { XIcon } from "lucide-react";
import { useLumenTheme, type MaterialInput, type MaterialColor } from "../themes";

import { Button } from "./button";
import { floatingMaterial } from "./shared/floating-material";
import styles from "./drawer/drawer.module.css";

export type DrawerSide = "top" | "right" | "bottom" | "left";
export type DrawerScrollBehavior = "inside" | "outside";
export type DrawerProps<Payload = unknown> = Omit<
  DrawerPrimitive.Root.Props<Payload>,
  | "swipeDirection"
  | "snapPoints"
  | "snapPoint"
  | "defaultSnapPoint"
  | "onSnapPointChange"
  | "snapToSequentialPoints"
> & { side?: DrawerSide };
const DrawerSideContext = React.createContext<DrawerSide>("right");
const swipeDirections = { top: "up", right: "right", bottom: "down", left: "left" } as const;

const DrawerModalContext = React.createContext<DrawerPrimitive.Root.Props["modal"]>(true);

function DrawerRoot<Payload>({ modal = true, side = "right", ...props }: DrawerProps<Payload>) {
  return (
    <DrawerModalContext value={modal}>
      <DrawerSideContext value={side}>
        <DrawerPrimitive.Root modal={modal} swipeDirection={swipeDirections[side]} {...props} />
      </DrawerSideContext>
    </DrawerModalContext>
  );
}

function DrawerTrigger<Payload>({ ...props }: DrawerPrimitive.Trigger.Props<Payload>) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" data-lumen-action="" {...props} />;
}

function DrawerPortal({ container, className, ...props }: DrawerPrimitive.Portal.Props) {
  const { portalContainer } = useLumenTheme();
  return (
    <DrawerPrimitive.Portal
      data-slot="drawer-portal"
      className={
        typeof className === "function"
          ? (state) => cn("contents", className(state))
          : cn("contents", className)
      }
      container={container ?? portalContainer ?? undefined}
      {...props}
    />
  );
}

function DrawerClose({ ...props }: DrawerPrimitive.Close.Props) {
  return <DrawerPrimitive.Close data-slot="drawer-close" data-lumen-action="" {...props} />;
}

function DrawerOverlay({ className, ...props }: DrawerPrimitive.Backdrop.Props) {
  const baseClassName =
    "fixed inset-0 z-50 bg-black/15 backdrop-blur-xs transition-opacity duration-200 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none";
  return (
    <DrawerPrimitive.Backdrop
      data-slot="drawer-overlay"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

function DrawerContent({
  className,
  material,
  color = "default",
  scrollBehavior = "inside",
  style,
  children,
  showCloseButton = true,
  portalContainer,
  ...props
}: Omit<DrawerPrimitive.Popup.Props, "color"> & {
  material?: MaterialInput;
  color?: MaterialColor;
  scrollBehavior?: DrawerScrollBehavior;
  showCloseButton?: boolean;
  portalContainer?: DrawerPrimitive.Portal.Props["container"];
}) {
  const modal = React.useContext(DrawerModalContext);
  const side = React.useContext(DrawerSideContext);
  const {
    className: materialClassName,
    style: materialStyle,
    ...surfaceProps
  } = useSurfaceMaterial(material ?? (color === "default" ? floatingMaterial : "panel"), {
    color,
    shadow: "lg",
    interactive: false,
  });
  const baseClassName = cn(
    styles.panel,
    "group/drawer pointer-events-auto relative z-50 flex min-h-0 shrink-0 flex-col gap-5 p-6 text-sm outline-none",
    "max-h-dvh",
    scrollBehavior === "inside"
      ? "overflow-hidden"
      : "overflow-x-hidden overflow-y-auto overscroll-contain",
  );
  const surfaceClassName: DrawerPrimitive.Popup.Props["className"] =
    typeof className === "function"
      ? (state) => cn(materialClassName, baseClassName, className(state))
      : cn(materialClassName, baseClassName, className);
  const surfaceStyle: DrawerPrimitive.Popup.Props["style"] =
    typeof style === "function"
      ? (state) => ({ ...materialStyle, ...style(state) })
      : { ...materialStyle, ...style };
  return (
    <DrawerPortal container={portalContainer}>
      {modal === true && <DrawerOverlay forceRender />}
      <DrawerPrimitive.Viewport
        data-slot="drawer-viewport"
        data-side={side}
        className={cn(
          styles.viewport,
          "fixed inset-0 z-50 flex overflow-clip",
          modal !== true && "pointer-events-none",
        )}
      >
        <DrawerPrimitive.Popup
          data-slot="drawer-content"
          data-side={side}
          data-scroll={scrollBehavior}
          data-close-button={showCloseButton || undefined}
          className={surfaceClassName}
          style={surfaceStyle}
          {...mergeProps<"div">(surfaceProps, props)}
        >
          {children}
          {showCloseButton && (
            <DrawerPrimitive.Close
              data-slot="drawer-close"
              data-lumen-action=""
              render={
                <Button
                  variant="clear"
                  color="default"
                  className="absolute top-3 right-3"
                  size="icon-sm"
                />
              }
            >
              <XIcon />
              <span className="sr-only">关闭</span>
            </DrawerPrimitive.Close>
          )}
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPortal>
  );
}

function DrawerHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-header"
      className={cn(
        "flex shrink-0 flex-col gap-1.5 group-data-[close-button]/drawer:pr-8",
        className,
      )}
      {...props}
    />
  );
}

function DrawerBody({ className, ...props }: DrawerPrimitive.Content.Props) {
  const classes =
    "-mx-6 -my-1 min-h-0 px-6 py-1 leading-relaxed group-data-[scroll=inside]/drawer:overflow-y-auto group-data-[scroll=inside]/drawer:overscroll-contain group-data-[scroll=outside]/drawer:shrink-0";
  return (
    <DrawerPrimitive.Content
      data-slot="drawer-body"
      className={
        typeof className === "function"
          ? (state) => cn(classes, className(state))
          : cn(classes, className)
      }
      {...props}
    />
  );
}

function DrawerFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean;
}) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("flex shrink-0 flex-wrap items-center justify-end gap-2", className)}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DrawerPrimitive.Close render={<Button variant="glass" color="default" />}>
          关闭
        </DrawerPrimitive.Close>
      )}
    </div>
  );
}

function DrawerTitle({ className, ...props }: DrawerPrimitive.Title.Props) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={
        typeof className === "function"
          ? (state) => cn("text-lg leading-snug font-medium tracking-tight", className(state))
          : cn("text-lg leading-snug font-medium tracking-tight", className)
      }
      {...props}
    />
  );
}

function DrawerDescription({ className, ...props }: DrawerPrimitive.Description.Props) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={
        typeof className === "function"
          ? (state) => cn("text-sm leading-relaxed opacity-65", className(state))
          : cn("text-sm leading-relaxed opacity-65", className)
      }
      {...props}
    />
  );
}

export const Drawer = /* @__PURE__ */ Object.assign(DrawerRoot, {
  Trigger: DrawerTrigger,
  Content: DrawerContent,
  Header: DrawerHeader,
  Title: DrawerTitle,
  Description: DrawerDescription,
  Body: DrawerBody,
  Footer: DrawerFooter,
  Close: DrawerClose,
});

export type DrawerTriggerProps<Payload = unknown> = DrawerPrimitive.Trigger.Props<Payload>;
export type DrawerContentProps = React.ComponentProps<typeof DrawerContent>;
export type DrawerHeaderProps = React.ComponentProps<typeof DrawerHeader>;
export type DrawerBodyProps = DrawerPrimitive.Content.Props;
export type DrawerFooterProps = React.ComponentProps<typeof DrawerFooter>;
export type DrawerTitleProps = DrawerPrimitive.Title.Props;
export type DrawerDescriptionProps = DrawerPrimitive.Description.Props;
export type DrawerCloseProps = DrawerPrimitive.Close.Props;
