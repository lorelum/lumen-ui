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
  variant = "panel",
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
  } as CSSProperties;
  const classes = cn(
    materialClass,
    styles.surface,
    "group/toast flex items-start rounded-xl text-sm leading-5 outline-none [&>[data-slot=toast-close]]:-my-1 [&>[data-slot=toast-action]]:-my-1",
    size === "sm"
      ? "gap-2 rounded-full px-4 py-2.5"
      : size === "lg"
        ? "gap-3 p-4"
        : "gap-2.5 p-3.5",
  );
  return (
    <ToastAppearanceContext value={{ variant, type: toast.type }}>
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
  const { type, variant } = useContext(ToastAppearanceContext);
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
        "flex size-5 shrink-0 items-center justify-center [&_svg]:size-[18px]",
        className,
      )}
      style={{
        color: variant === "solid" ? "inherit" : "var(--toast-accent)",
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
  const classes = "min-w-0 flex-1 space-y-0.5";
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
  const classes = "font-medium leading-5 text-(--toast-ink) [overflow-wrap:anywhere]";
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
  const classes = "leading-5 opacity-70 [overflow-wrap:anywhere]";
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
    "inline-flex min-h-7 shrink-0 cursor-pointer items-center justify-center rounded-md bg-current/10 px-2.5 py-1 text-xs leading-5 font-medium text-(--toast-ink) hover:bg-current/15 focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50";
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
    "flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md opacity-55 hover:bg-current/10 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50";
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
      </ToastContent>
      <div className="-my-1 flex max-w-[40%] shrink-0 items-start gap-1">
        {toast.actionProps && <ToastAction />}
        <ToastClose />
      </div>
    </>
  );
}
function ToastViewport({
  placement = "bottom-end",
  size = "default",
  variant = "panel",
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
