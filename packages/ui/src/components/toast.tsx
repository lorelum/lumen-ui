"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import type { CSSProperties } from "react";
import { useLumenTheme, useMaterial, type MaterialInput } from "../themes";
import { floatingMaterial, floatingSurfaceOptions } from "./shared/floating-material";

export const useToastManager = ToastPrimitive.useToastManager;
export const createToastManager = ToastPrimitive.createToastManager;
export type ToastProps = ToastPrimitive.Root.Props & { material?: MaterialInput };
export type ToastProviderProps = ToastPrimitive.Provider.Props;
export type ToastContentProps = ToastPrimitive.Content.Props;
export type ToastTitleProps = ToastPrimitive.Title.Props;
export type ToastDescriptionProps = ToastPrimitive.Description.Props;
export type ToastActionProps = ToastPrimitive.Action.Props;
export type ToastCloseProps = ToastPrimitive.Close.Props;
export type ToastViewportProps = ToastPrimitive.Viewport.Props & {
  portalContainer?: ToastPrimitive.Portal.Props["container"];
  placement?: "top-start" | "top-end" | "bottom-start" | "bottom-end";
  material?: MaterialInput;
};

function ToastRoot({ material = floatingMaterial, className, style, toast, ...props }: ToastProps) {
  const {
    className: materialClass,
    style: materialStyle,
    ...surface
  } = useMaterial(material, floatingSurfaceOptions);
  const classes = cn(
    materialClass,
    "group/toast pointer-events-auto relative flex w-full items-start gap-3 rounded-xl p-4 text-sm outline-none [transform:translate(var(--toast-swipe-movement-x,0px),var(--toast-swipe-movement-y,0px))] transition-opacity duration-150 data-starting-style:opacity-0 data-ending-style:opacity-0 data-limited:hidden motion-reduce:transition-none",
  );
  return (
    <ToastPrimitive.Root
      {...mergeProps<"div">(surface, props)}
      toast={toast}
      data-slot="toast"
      className={
        typeof className === "function"
          ? (state) => cn(classes, className(state))
          : cn(classes, className)
      }
      style={
        typeof style === "function"
          ? (state) => ({ ...materialStyle, ...style(state) })
          : { ...materialStyle, ...style }
      }
    />
  );
}

function ToastContent({ className, ...props }: ToastContentProps) {
  const classes = "min-w-0 flex-1 space-y-1";
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      {...props}
      className={
        typeof className === "function"
          ? (state) => cn(classes, className(state))
          : cn(classes, className)
      }
    />
  );
}
function ToastTitle({ className, ...props }: ToastTitleProps) {
  const classes = "text-sm leading-snug font-medium break-words";
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      {...props}
      className={
        typeof className === "function"
          ? (state) => cn(classes, className(state))
          : cn(classes, className)
      }
    />
  );
}
function ToastDescription({ className, ...props }: ToastDescriptionProps) {
  const classes = "text-sm leading-relaxed opacity-65 break-words";
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      {...props}
      className={
        typeof className === "function"
          ? (state) => cn(classes, className(state))
          : cn(classes, className)
      }
    />
  );
}
function ToastAction({ className, ...props }: ToastActionProps) {
  const classes =
    "mt-2 inline-flex cursor-pointer items-center rounded-md px-2 py-1 text-xs font-medium bg-foreground/5 hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50";
  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      {...props}
      className={
        typeof className === "function"
          ? (state) => cn(classes, className(state))
          : cn(classes, className)
      }
    />
  );
}
function ToastClose({
  className,
  children,
  "aria-label": label = "关闭通知",
  ...props
}: ToastCloseProps) {
  const classes =
    "-mt-1 -mr-1 flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md opacity-60 hover:opacity-100 hover:bg-foreground/5 focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50";
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      {...props}
      aria-label={label}
      className={
        typeof className === "function"
          ? (state) => cn(classes, className(state))
          : cn(classes, className)
      }
    >
      {children ?? (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="m4 4 8 8M12 4l-8 8" />
        </svg>
      )}
    </ToastPrimitive.Close>
  );
}
function ToastList({ material }: { material?: MaterialInput }) {
  const { toasts } = useToastManager();
  return toasts.map((toast) => (
    <ToastRoot key={toast.id} toast={toast} material={material}>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className={cn(
          "mt-0.5 size-4 shrink-0",
          toast.type === "success"
            ? "text-success"
            : toast.type === "error"
              ? "text-danger"
              : "opacity-60",
        )}
      >
        <circle cx="10" cy="10" r="8" />
        {toast.type === "success" ? <path d="m6 10 3 3 5-6" /> : <path d="M10 6v5m0 2v1" />}
      </svg>
      <ToastContent>
        {toast.title != null && <ToastTitle>{toast.title}</ToastTitle>}
        {toast.description != null && <ToastDescription>{toast.description}</ToastDescription>}
        {toast.actionProps && <ToastAction {...toast.actionProps} />}
      </ToastContent>
      <ToastClose />
    </ToastRoot>
  ));
}
function ToastViewport({
  portalContainer,
  placement = "bottom-end",
  material,
  className,
  children,
  ...props
}: ToastViewportProps) {
  const { theme, mode } = useLumenTheme();
  const classes = cn(
    "pointer-events-none fixed z-50 flex w-88 max-w-[calc(100%-2rem)] flex-col gap-3 outline-none",
    placement.startsWith("top") ? "top-4" : "bottom-4",
    placement.endsWith("start") ? "start-4" : "end-4",
  );
  return (
    <ToastPrimitive.Portal
      container={portalContainer}
      className={cn("lumen-ui contents", mode === "dark" && "dark")}
      data-preset="linen"
      style={
        {
          ...theme.variables?.default,
          ...theme.variables?.[mode],
          colorScheme: mode,
        } as CSSProperties
      }
    >
      <ToastPrimitive.Viewport
        data-slot="toast-viewport"
        {...props}
        className={
          typeof className === "function"
            ? (state) => cn(classes, className(state))
            : cn(classes, className)
        }
      >
        {children ?? <ToastList material={material} />}
      </ToastPrimitive.Viewport>
    </ToastPrimitive.Portal>
  );
}
export const Toast = /* @__PURE__ */ Object.assign(ToastRoot, {
  Provider: ToastPrimitive.Provider,
  Viewport: ToastViewport,
  Content: ToastContent,
  Title: ToastTitle,
  Description: ToastDescription,
  Action: ToastAction,
  Close: ToastClose,
});
