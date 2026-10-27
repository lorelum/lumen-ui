"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { useContext, type ComponentProps, type CSSProperties } from "react";
import { Check, CircleAlert, Info, LoaderCircle, TriangleAlert, X } from "lucide-react";
import { controlMaterial, resolveMaterialColor, useLumenTheme, useMaterial } from "../themes";
import { feedbackMaterial } from "./shared/feedback-material";
import { ToastAppearanceContext } from "./toast/context";
import type {
  ToastData,
  ToastObject,
  ToastProps,
  ToastProviderProps,
  ToastPlacement,
} from "./toast/types";
import styles from "./toast/toast.module.css";
export type * from "./toast/types";

export function useToastManager<Data extends ToastData = ToastData>() {
  return ToastPrimitive.useToastManager<Data>();
}
export function createToastManager<Data extends ToastData = ToastData>() {
  return ToastPrimitive.createToastManager<Data>();
}
export type ToastContentProps = ToastPrimitive.Content.Props;
export type ToastTitleProps = ToastPrimitive.Title.Props;
export type ToastDescriptionProps = ToastPrimitive.Description.Props;
export type ToastActionProps = ToastPrimitive.Action.Props;
export type ToastCloseProps = ToastPrimitive.Close.Props;
export type ToastIndicatorProps = ComponentProps<"span">;

function colorForType(type?: string) {
  if (type === "success" || type === "warning") return type;
  if (type === "error") return "danger";
  if (type === "info" || type === "loading") return "primary";
  return "default";
}
function ToastRoot({
  toast,
  variant = "soft",
  size = "default",
  color = colorForType(toast.type),
  material,
  className,
  style,
  ...props
}: ToastProps) {
  const { theme, mode } = useLumenTheme();
  const {
    className: materialClass,
    style: materialStyle,
    ...surface
  } = useMaterial(material ?? feedbackMaterial(variant, color, theme, mode), {
    color: material ? color : undefined,
    interactive: false,
    surface: "control",
    shadow: "md",
  });
  const accent =
    color === "default" ? "var(--muted-foreground)" : resolveMaterialColor(color, theme, mode);
  const ink =
    variant === "solid" || material
      ? "currentColor"
      : controlMaterial("flat", color, theme, mode).foreground;
  const css = {
    ...materialStyle,
    "--toast-accent": accent,
    "--toast-ink": ink,
    "--toast-icon-ink": controlMaterial("solid", color, theme, mode).foreground,
  } as CSSProperties;
  const classes = cn(
    materialClass,
    styles.surface,
    "group/toast flex items-start rounded-2xl outline-none",
    size === "sm"
      ? "gap-2.5 px-3 py-2.5 text-xs"
      : size === "lg"
        ? "gap-4 p-5 text-base"
        : "gap-3 p-4 text-sm",
  );
  return (
    <ToastAppearanceContext value={{ variant, size, type: toast.type }}>
      <ToastPrimitive.Root
        {...mergeProps<"div">(surface, props)}
        toast={toast}
        data-slot="toast"
        data-size={size}
        data-variant={variant}
        className={
          typeof className === "function"
            ? (state) => cn(classes, className(state))
            : cn(classes, className)
        }
        style={
          typeof style === "function"
            ? (state) => ({ ...css, ...style(state) })
            : { ...css, ...style }
        }
      />
    </ToastAppearanceContext>
  );
}
function ToastIndicator({ children, className, ...props }: ToastIndicatorProps) {
  const { type, size, variant } = useContext(ToastAppearanceContext);
  const Icon =
    type === "success"
      ? Check
      : type === "error"
        ? CircleAlert
        : type === "warning"
          ? TriangleAlert
          : type === "loading"
            ? LoaderCircle
            : Info;
  return (
    <span
      aria-hidden="true"
      {...props}
      data-slot="toast-indicator"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full",
        size === "sm"
          ? "size-6 [&_svg]:size-3.5"
          : size === "lg"
            ? "size-10 [&_svg]:size-5"
            : "size-8 [&_svg]:size-4",
        className,
      )}
      style={{
        background:
          variant === "solid"
            ? "color-mix(in oklab, currentColor 15%, transparent)"
            : "var(--toast-accent)",
        color: variant === "solid" ? "inherit" : "var(--toast-icon-ink)",
        ...props.style,
      }}
    >
      {children === undefined ? (
        <Icon
          className={type === "loading" ? "animate-spin motion-reduce:animate-none" : undefined}
        />
      ) : (
        children
      )}
    </span>
  );
}
function ToastContent({ className, ...props }: ToastContentProps) {
  const classes = "min-w-0 flex-1 space-y-1 self-center";
  return (
    <ToastPrimitive.Content
      {...props}
      data-slot="toast-content"
      className={
        typeof className === "function" ? (s) => cn(classes, className(s)) : cn(classes, className)
      }
    />
  );
}
function ToastTitle({ className, ...props }: ToastTitleProps) {
  const classes = "font-semibold leading-snug [overflow-wrap:anywhere]";
  return (
    <ToastPrimitive.Title
      {...props}
      data-slot="toast-title"
      className={
        typeof className === "function" ? (s) => cn(classes, className(s)) : cn(classes, className)
      }
    />
  );
}
function ToastDescription({ className, ...props }: ToastDescriptionProps) {
  const classes = "leading-relaxed opacity-75 [overflow-wrap:anywhere]";
  return (
    <ToastPrimitive.Description
      {...props}
      data-slot="toast-description"
      className={
        typeof className === "function" ? (s) => cn(classes, className(s)) : cn(classes, className)
      }
    />
  );
}
function ToastAction({ className, ...props }: ToastActionProps) {
  const classes =
    "mt-2 inline-flex cursor-pointer items-center rounded-lg bg-current/10 px-3 py-1.5 text-xs font-semibold text-(--toast-ink) hover:bg-current/15 focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50";
  return (
    <ToastPrimitive.Action
      {...props}
      data-slot="toast-action"
      className={
        typeof className === "function" ? (s) => cn(classes, className(s)) : cn(classes, className)
      }
    />
  );
}
function ToastClose({
  children,
  className,
  "aria-label": label = "关闭通知",
  ...props
}: ToastCloseProps) {
  const classes =
    "-me-1 -mt-1 flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg opacity-60 hover:bg-current/10 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50";
  return (
    <ToastPrimitive.Close
      {...props}
      data-slot="toast-close"
      aria-label={label}
      className={
        typeof className === "function" ? (s) => cn(classes, className(s)) : cn(classes, className)
      }
    >
      {children ?? <X aria-hidden="true" className="size-4" />}
    </ToastPrimitive.Close>
  );
}
function DefaultContent({ toast }: { toast: ToastObject }) {
  return (
    <>
      {toast.data?.icon !== null && <ToastIndicator>{toast.data?.icon}</ToastIndicator>}
      <ToastContent>
        {toast.title != null && <ToastTitle>{toast.title}</ToastTitle>}
        {toast.description != null && <ToastDescription>{toast.description}</ToastDescription>}
        {toast.actionProps && <ToastAction {...toast.actionProps} />}
      </ToastContent>
      <ToastClose />
    </>
  );
}
function ToastViewport({
  placement = "bottom-end",
  size = "default",
  variant = "soft",
  color,
  material,
  renderToast,
}: Omit<ToastProviderProps, "children">) {
  const { toasts } = useToastManager();
  const { theme, mode } = useLumenTheme();
  const groups = new Map<ToastPlacement, ToastObject[]>();
  for (const toast of toasts) {
    const key = toast.data?.placement ?? placement;
    const group = groups.get(key) ?? [];
    group.push(toast);
    groups.set(key, group);
  }
  return (
    <ToastPrimitive.Portal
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
      <ToastPrimitive.Viewport className={styles.viewport} aria-label="通知">
        {[...groups].map(([position, items]) => {
          let offset = 0;
          return (
            <div key={position} className={styles.lane} data-placement={position}>
              {items.map((toast) => {
                const y = offset;
                if (!toast.limited && toast.transitionStatus !== "ending")
                  offset += (toast.height ?? 0) + 12;
                return (
                  <div
                    key={toast.id}
                    className={styles.slot}
                    style={{ "--toast-offset": `${y}px` } as CSSProperties}
                  >
                    <ToastRoot
                      toast={toast}
                      variant={toast.data?.variant ?? variant}
                      size={toast.data?.size ?? size}
                      color={toast.data?.color ?? color ?? colorForType(toast.type)}
                      material={toast.data?.material ?? material}
                    >
                      {renderToast
                        ? renderToast(toast)
                        : (toast.data?.children ?? <DefaultContent toast={toast} />)}
                    </ToastRoot>
                  </div>
                );
              })}
            </div>
          );
        })}
      </ToastPrimitive.Viewport>
    </ToastPrimitive.Portal>
  );
}
function ToastProvider({
  children,
  timeout,
  limit,
  toastManager,
  ...appearance
}: ToastProviderProps) {
  return (
    <ToastPrimitive.Provider timeout={timeout} limit={limit} toastManager={toastManager}>
      {children}
      <ToastViewport {...appearance} />
    </ToastPrimitive.Provider>
  );
}
export const Toast = /* @__PURE__ */ Object.assign(ToastRoot, {
  Provider: ToastProvider,
  Content: ToastContent,
  Indicator: ToastIndicator,
  Title: ToastTitle,
  Description: ToastDescription,
  Action: ToastAction,
  Close: ToastClose,
});
