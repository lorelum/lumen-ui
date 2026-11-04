import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { ArrowUp, Square } from "lucide-react";
import { cn } from "cn";
import { Button, type ButtonProps } from "../components/button";
import { TextareaControl, type TextareaControlProps } from "../components/shared/textarea-control";
import { useControlFocus } from "../components/shared/use-control-focus";
import { controlMaterial, MaterialFocus, type MaterialInput } from "../themes";
import { useSurfaceMaterial } from "../components/shared/use-surface-material";

const PromptInputContext = React.createContext({ disabled: false });
export type PromptInputProps = React.ComponentPropsWithRef<"form"> & {
  variant?: "glass" | "flat";
  material?: MaterialInput;
  disabled?: boolean;
};
export type PromptInputTextareaProps = Omit<TextareaControlProps, "surface" | "focusVisible"> & {
  submitOnEnter?: boolean;
};
export type PromptInputFooterProps = React.ComponentPropsWithRef<"div">;
export type PromptInputToolsProps = React.ComponentPropsWithRef<"div">;
export type PromptInputActionsProps = React.ComponentPropsWithRef<"div">;
export type PromptInputSubmitProps = ButtonProps;
export type PromptInputStopProps = ButtonProps;

function PromptInputRoot({
  variant = "glass",
  material,
  disabled = false,
  onSubmit,
  className,
  children,
  ...props
}: PromptInputProps) {
  const focus = useControlFocus({ policy: "input", within: true, disabled });
  const surface = useSurfaceMaterial(material ?? controlMaterial(variant), {
    interactive: !disabled,
    shadow: variant === "flat" ? "none" : "sm",
  });
  return (
    <PromptInputContext.Provider value={{ disabled }}>
      <form
        {...mergeProps<"form">(surface, focus.focusProps, props)}
        onSubmit={(event) => {
          event.preventDefault();
          if (!disabled) onSubmit?.(event);
        }}
        data-slot="prompt-input"
        data-disabled={disabled ? "" : undefined}
        data-material-focus={!disabled ? "" : undefined}
        className={cn(
          surface.className,
          "relative w-full min-w-0 rounded-2xl font-normal tracking-[-0.015em] data-disabled:opacity-50",
          className,
        )}
      >
        <MaterialFocus active={focus.active} glow={variant !== "flat"} />
        {children}
      </form>
    </PromptInputContext.Provider>
  );
}
function PromptInputTextarea({
  submitOnEnter = true,
  disabled,
  readOnly,
  onKeyDown,
  onCompositionStart,
  onCompositionEnd,
  rows = 2,
  "aria-label": ariaLabel = "输入消息",
  ...props
}: PromptInputTextareaProps) {
  const context = React.useContext(PromptInputContext);
  const composing = React.useRef(false);
  return (
    <TextareaControl
      {...props}
      rows={rows}
      aria-label={ariaLabel}
      disabled={disabled || context.disabled}
      readOnly={readOnly}
      {...mergeProps<"textarea">(
        {
          onCompositionStart: () => {
            composing.current = true;
          },
          onCompositionEnd: () => {
            composing.current = false;
          },
          onKeyDown: (event) => {
            if (
              event.defaultPrevented ||
              !submitOnEnter ||
              readOnly ||
              event.key !== "Enter" ||
              event.shiftKey ||
              event.ctrlKey ||
              event.altKey ||
              event.metaKey ||
              composing.current ||
              event.nativeEvent.isComposing ||
              event.nativeEvent.keyCode === 229
            )
              return;
            const form = event.currentTarget.form;
            if (!form) return;
            event.preventDefault();
            const submitter = form.querySelector<HTMLButtonElement | HTMLInputElement>(
              'button[type="submit"], input[type="submit"]',
            );
            if (submitter?.disabled) return;
            form.requestSubmit(submitter ?? undefined);
          },
        },
        { onKeyDown, onCompositionStart, onCompositionEnd },
      )}
    />
  );
}
function PromptInputFooter({ className, ...props }: PromptInputFooterProps) {
  return (
    <div
      {...props}
      data-slot="prompt-input-footer"
      className={cn(
        "relative z-1 flex min-w-0 flex-wrap items-end justify-between gap-2 px-3 pb-3",
        className,
      )}
    />
  );
}
function PromptInputTools({ className, ...props }: PromptInputToolsProps) {
  return (
    <div
      {...props}
      data-slot="prompt-input-tools"
      className={cn("flex min-w-0 flex-wrap items-center gap-1", className)}
    />
  );
}
function PromptInputActions({ className, ...props }: PromptInputActionsProps) {
  return (
    <div
      {...props}
      data-slot="prompt-input-actions"
      className={cn("ml-auto flex shrink-0 items-center gap-1", className)}
    />
  );
}
function PromptInputSubmit({ disabled, children, ...props }: PromptInputSubmitProps) {
  const context = React.useContext(PromptInputContext);
  return (
    <Button
      variant="solid"
      size="icon-sm"
      aria-label="发送消息"
      {...props}
      type="submit"
      disabled={disabled || context.disabled}
    >
      {children ?? <ArrowUp />}
    </Button>
  );
}
function PromptInputStop({ disabled, children, ...props }: PromptInputStopProps) {
  const context = React.useContext(PromptInputContext);
  return (
    <Button
      variant="glass"
      color="default"
      size="icon-sm"
      aria-label="停止生成"
      {...props}
      type="button"
      disabled={disabled || context.disabled}
    >
      {children ?? <Square />}
    </Button>
  );
}
export const PromptInput = Object.assign(PromptInputRoot, {
  Textarea: PromptInputTextarea,
  Footer: PromptInputFooter,
  Tools: PromptInputTools,
  Actions: PromptInputActions,
  Submit: PromptInputSubmit,
  Stop: PromptInputStop,
});
