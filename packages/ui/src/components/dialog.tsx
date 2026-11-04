import { useSurfaceMaterial } from "./shared/use-surface-material";
import * as React from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { useLumenTheme, type MaterialInput, type MaterialColor } from "../themes";

import { Button } from "./button";
import {
  dialogMaterial,
  dialogSizes,
  type DialogSize,
  type DialogScrollBehavior,
} from "./dialog/appearance";
import { XIcon } from "lucide-react";

export const DialogModalContext = React.createContext<DialogPrimitive.Root.Props["modal"]>(true);

function DialogRoot<Payload>({ modal = true, ...props }: DialogPrimitive.Root.Props<Payload>) {
  return (
    <DialogModalContext value={modal}>
      <DialogPrimitive.Root modal={modal} {...props} />
    </DialogModalContext>
  );
}

function DialogTrigger<Payload>({ ...props }: DialogPrimitive.Trigger.Props<Payload>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" data-lumen-action="" {...props} />;
}

function DialogPortal({ container, className, ...props }: DialogPrimitive.Portal.Props) {
  const { portalContainer } = useLumenTheme();
  return (
    <DialogPrimitive.Portal
      data-slot="dialog-portal"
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

function DialogClose({ ...props }: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" data-lumen-action="" {...props} />;
}

function DialogOverlay({ className, ...props }: DialogPrimitive.Backdrop.Props) {
  const baseClassName =
    "fixed inset-0 z-50 bg-black/15 backdrop-blur-xs transition-opacity duration-200 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none";
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

function DialogContent({
  className,
  material,
  color = "default",
  size = "default",
  scrollBehavior = "inside",
  style,
  children,
  showCloseButton = true,
  portalContainer,
  ...props
}: Omit<DialogPrimitive.Popup.Props, "color"> & {
  material?: MaterialInput;
  color?: MaterialColor;
  size?: DialogSize;
  scrollBehavior?: DialogScrollBehavior;
  showCloseButton?: boolean;
  portalContainer?: DialogPrimitive.Portal.Props["container"];
}) {
  const modal = React.useContext(DialogModalContext);
  const {
    className: materialClassName,
    style: materialStyle,
    ...surfaceProps
  } = useSurfaceMaterial(material ?? dialogMaterial(color), {
    color,
    shadow: "lg",
    interactive: false,
  });
  const baseClassName = cn(
    "group/dialog pointer-events-auto relative z-50 m-auto flex w-full min-h-0 shrink-0 flex-col gap-5 rounded-2xl p-6 text-sm outline-none transition-[opacity,scale] duration-200 ease-out data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 motion-reduce:transition-none",
    dialogSizes[size],
    scrollBehavior === "inside" && "max-h-[calc(100dvh-2rem)] overflow-y-auto",
  );
  const surfaceClassName: DialogPrimitive.Popup.Props["className"] =
    typeof className === "function"
      ? (state) => cn(materialClassName, baseClassName, className(state))
      : cn(materialClassName, baseClassName, className);
  const surfaceStyle: DialogPrimitive.Popup.Props["style"] =
    typeof style === "function"
      ? (state) => ({ ...materialStyle, ...style(state) })
      : { ...materialStyle, ...style };
  return (
    <DialogPortal container={portalContainer}>
      {modal === true && <DialogOverlay forceRender />}
      <DialogPrimitive.Viewport
        data-slot="dialog-viewport"
        className={cn(
          "fixed inset-0 z-50 flex overflow-y-auto overscroll-contain p-4",
          modal !== true && "pointer-events-none",
        )}
      >
        <DialogPrimitive.Popup
          data-slot="dialog-content"
          data-size={size}
          data-scroll={scrollBehavior}
          data-close-button={showCloseButton || undefined}
          className={surfaceClassName}
          style={surfaceStyle}
          {...mergeProps<"div">(surfaceProps, props)}
        >
          {children}
          {showCloseButton && (
            <DialogPrimitive.Close
              data-slot="dialog-close"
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
            </DialogPrimitive.Close>
          )}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Viewport>
    </DialogPortal>
  );
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn(
        "flex shrink-0 flex-col gap-1.5 group-data-[close-button]/dialog:pr-8",
        className,
      )}
      {...props}
    />
  );
}

function DialogBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-body"
      className={cn(
        "-mx-6 -my-1 min-h-0 px-6 py-1 leading-relaxed group-data-[scroll=inside]/dialog:overflow-y-auto group-data-[scroll=inside]/dialog:overscroll-contain",
        className,
      )}
      {...props}
    />
  );
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean;
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("flex shrink-0 flex-wrap items-center justify-end gap-2", className)}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close render={<Button variant="glass" color="default" />}>
          关闭
        </DialogPrimitive.Close>
      )}
    </div>
  );
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={
        typeof className === "function"
          ? (state) => cn("text-lg leading-snug font-medium tracking-tight", className(state))
          : cn("text-lg leading-snug font-medium tracking-tight", className)
      }
      {...props}
    />
  );
}

function DialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={
        typeof className === "function"
          ? (state) => cn("text-sm leading-relaxed opacity-65", className(state))
          : cn("text-sm leading-relaxed opacity-65", className)
      }
      {...props}
    />
  );
}

export const Dialog = /* @__PURE__ */ Object.assign(DialogRoot, {
  Trigger: DialogTrigger,
  Content: DialogContent,
  Header: DialogHeader,
  Title: DialogTitle,
  Description: DialogDescription,
  Body: DialogBody,
  Footer: DialogFooter,
  Close: DialogClose,
  Portal: DialogPortal,
  Overlay: DialogOverlay,
});

export type { DialogSize, DialogScrollBehavior } from "./dialog/appearance";
