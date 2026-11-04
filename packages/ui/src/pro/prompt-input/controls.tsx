import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { ArrowUp, ListPlus, Paperclip, Square } from "lucide-react";
import { Button, type ButtonProps } from "../../components/button";
import { Spinner } from "../../components/spinner";
import {
  TextareaControl,
  type TextareaControlProps,
} from "../../components/shared/textarea-control";
import { getSubmitIntent, usePromptInput } from "./context";

export type PromptInputTextareaProps = Omit<TextareaControlProps, "surface" | "focusVisible"> & {
  submitOnEnter?: boolean;
};
export function PromptInputTextarea({
  submitOnEnter = true,
  disabled,
  readOnly,
  onKeyDown,
  onCompositionStart,
  onCompositionEnd,
  rows = 2,
  "aria-label": ariaLabel = "任务内容",
  ...props
}: PromptInputTextareaProps) {
  const context = usePromptInput();
  const composing = React.useRef(false);
  const inputReadOnly = readOnly || context.readOnly;
  const inputDisabled = disabled || context.disabled;
  return (
    <TextareaControl
      {...props}
      rows={rows}
      aria-label={ariaLabel}
      disabled={inputDisabled}
      readOnly={inputReadOnly}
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
              inputReadOnly ||
              inputDisabled ||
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
            if (context.runState === "running" && !context.allowQueue) return;
            const form = event.currentTarget.form;
            if (!form) return;
            event.preventDefault();
            if (getSubmitIntent(context)) form.requestSubmit();
          },
        },
        { onKeyDown, onCompositionStart, onCompositionEnd },
      )}
    />
  );
}
export type PromptInputAttachProps = ButtonProps & { accept?: string; multiple?: boolean };
export function PromptInputAttach({
  accept,
  multiple = true,
  children,
  disabled,
  onClick,
  ...props
}: PromptInputAttachProps) {
  const context = usePromptInput();
  const input = React.useRef<HTMLInputElement>(null);
  const blocked = disabled || context.disabled || context.readOnly || !context.onFilesSelect;
  return (
    <>
      <input
        ref={input}
        type="file"
        accept={accept}
        multiple={multiple}
        hidden
        disabled={blocked}
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);
          event.target.value = "";
          if (files.length && !blocked) context.onFilesSelect?.(files, { source: "picker" });
        }}
      />
      <Button
        variant="clear"
        color="default"
        size="icon-sm"
        aria-label="添加附件"
        {...props}
        type="button"
        disabled={blocked}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) input.current?.click();
        }}
      >
        {children ?? <Paperclip />}
      </Button>
    </>
  );
}
export type PromptInputSubmitProps = Omit<ButtonProps, "disabled">;
export function PromptInputSubmit({ children, ...props }: PromptInputSubmitProps) {
  const context = usePromptInput();
  if (context.runState === "running" && !context.allowQueue) return null;
  const queue = context.runState === "running";
  return (
    <Button
      variant="solid"
      size={queue ? "sm" : "icon-sm"}
      aria-label={context.submitting ? "正在接受任务" : queue ? "加入队列" : "发送任务"}
      aria-busy={context.submitting || undefined}
      {...props}
      type="submit"
      disabled={!getSubmitIntent(context)}
    >
      {children ??
        (context.submitting ? (
          <Spinner size="sm" label={null} />
        ) : queue ? (
          <>
            <ListPlus aria-hidden="true" />
            排队
          </>
        ) : (
          <ArrowUp aria-hidden="true" />
        ))}
    </Button>
  );
}
export type PromptInputStopProps = ButtonProps;
export function PromptInputStop({ disabled, children, ...props }: PromptInputStopProps) {
  const context = usePromptInput();
  if (context.runState === "idle") return null;
  const stopping = context.runState === "stopping";
  return (
    <Button
      variant="flat"
      color="default"
      size="icon-sm"
      aria-label={stopping ? "正在停止" : "停止任务"}
      aria-busy={stopping || undefined}
      {...props}
      type="button"
      disabled={disabled || context.disabled || stopping}
    >
      {children ?? (stopping ? <Spinner size="sm" label={null} /> : <Square aria-hidden="true" />)}
    </Button>
  );
}
