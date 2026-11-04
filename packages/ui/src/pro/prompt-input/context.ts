import { createContext, useContext } from "react";

export type PromptInputRunState = "idle" | "running" | "stopping";
export type PromptInputSubmitIntent = "send" | "queue";
export type PromptInputFileSource = "picker" | "paste" | "drop";
export type PromptInputFilesCallback = (
  files: File[],
  details: { source: PromptInputFileSource },
) => void;
export interface PromptInputState {
  disabled: boolean;
  readOnly: boolean;
  runState: PromptInputRunState;
  allowQueue: boolean;
  submitDisabled: boolean;
  submitting: boolean;
}
export function getSubmitIntent(
  state: PromptInputState,
  form?: Pick<HTMLFormElement, "reportValidity">,
): PromptInputSubmitIntent | null {
  if (
    state.disabled ||
    state.readOnly ||
    state.submitDisabled ||
    state.submitting ||
    state.runState === "stopping"
  )
    return null;
  if (state.runState === "running" && !state.allowQueue) return null;
  // Only the form submit path supplies the form. Field validation has already
  // run there; report once to cover native controls outside a Field as well.
  if (form && !form.reportValidity()) return null;
  if (state.runState === "running") return "queue";
  return "send";
}
export const PromptInputContext = createContext<
  (PromptInputState & { onFilesSelect?: PromptInputFilesCallback }) | null
>(null);
export function usePromptInput() {
  const context = useContext(PromptInputContext);
  if (!context) throw new Error("PromptInput parts must be used inside PromptInput.");
  return context;
}
