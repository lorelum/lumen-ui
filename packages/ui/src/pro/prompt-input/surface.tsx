import type * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { Form, type FormProps } from "../../components/form";
import { useControlFocus } from "../../components/shared/use-control-focus";
import { useSurfaceMaterial } from "../../components/shared/use-surface-material";
import { controlMaterial, MaterialFocus, type MaterialInput } from "../../themes";
import {
  getSubmitIntent,
  PromptInputContext,
  type PromptInputFilesCallback,
  type PromptInputRunState,
  type PromptInputSubmitIntent,
} from "./context";
import { usePromptFiles } from "./files";

export type PromptInputProps = Omit<FormProps, "onSubmit" | "onFormSubmit" | "action"> & {
  variant?: "glass" | "flat";
  material?: MaterialInput;
  disabled?: boolean;
  readOnly?: boolean;
  runState?: PromptInputRunState;
  allowQueue?: boolean;
  submitDisabled?: boolean;
  submitting?: boolean;
  onFilesSelect?: PromptInputFilesCallback;
  onSubmit?: (
    event: React.FormEvent<HTMLFormElement>,
    details: { intent: PromptInputSubmitIntent },
  ) => void;
};
export function PromptInputRoot({
  variant = "glass",
  material,
  disabled = false,
  readOnly = false,
  runState = "idle",
  allowQueue = false,
  submitDisabled = false,
  submitting = false,
  onFilesSelect,
  onSubmit,
  className,
  style,
  children,
  ...props
}: PromptInputProps) {
  const state = { disabled, readOnly, runState, allowQueue, submitDisabled, submitting };
  const focus = useControlFocus({ policy: "input", within: true, disabled });
  const isFlatSurface =
    variant === "flat" ||
    material === "flat" ||
    (typeof material === "object" && material !== null && material.preset === "flat");
  const surface = useSurfaceMaterial(material ?? controlMaterial(variant), {
    interactive: !disabled && !readOnly,
    shadow: isFlatSurface ? "none" : "sm",
  });
  const files = usePromptFiles(onFilesSelect, disabled || readOnly);
  const base = cn(
    surface.className,
    "relative flex w-full min-w-0 flex-col gap-0 rounded-2xl font-normal tracking-[-0.015em] data-disabled:opacity-50",
  );
  return (
    <PromptInputContext.Provider value={{ ...state, onFilesSelect }}>
      <Form
        {...mergeProps<"form">(surface, focus.focusProps, files.handlers, props)}
        onSubmit={(event) => {
          event.preventDefault();
          const intent = getSubmitIntent(state, event.currentTarget);
          if (intent) onSubmit?.(event, { intent });
        }}
        data-slot="prompt-input"
        data-disabled={disabled ? "" : undefined}
        data-readonly={readOnly ? "" : undefined}
        data-dragging={files.dragging ? "" : undefined}
        data-material-focus={!disabled ? "" : undefined}
        className={
          typeof className === "function"
            ? (formState) => cn(base, className(formState))
            : cn(base, className)
        }
        style={
          typeof style === "function"
            ? (formState) => ({ ...surface.style, ...style(formState) })
            : { ...surface.style, ...style }
        }
      >
        <MaterialFocus active={focus.active || files.dragging} glow={!isFlatSurface} />
        {files.dragging && (
          <div role="status" className="relative z-1 px-4 pt-3 text-sm text-primary">
            松开添加附件
          </div>
        )}
        {children}
      </Form>
    </PromptInputContext.Provider>
  );
}
