import { PromptInputRoot } from "./prompt-input/surface";
import {
  PromptInputTextarea,
  PromptInputAttach,
  PromptInputSubmit,
  PromptInputStop,
} from "./prompt-input/controls";
import {
  PromptInputHeader,
  PromptInputAttachments,
  PromptInputFooter,
  PromptInputTools,
  PromptInputActions,
} from "./prompt-input/layout";
export type { PromptInputProps } from "./prompt-input/surface";
export type {
  PromptInputRunState,
  PromptInputSubmitIntent,
  PromptInputFileSource,
} from "./prompt-input/context";
export type {
  PromptInputTextareaProps,
  PromptInputAttachProps,
  PromptInputSubmitProps,
  PromptInputStopProps,
} from "./prompt-input/controls";
export type {
  PromptInputHeaderProps,
  PromptInputAttachmentsProps,
  PromptInputFooterProps,
  PromptInputToolsProps,
  PromptInputActionsProps,
} from "./prompt-input/layout";
export const PromptInput = Object.assign(PromptInputRoot, {
  Textarea: PromptInputTextarea,
  Attach: PromptInputAttach,
  Submit: PromptInputSubmit,
  Stop: PromptInputStop,
  Header: PromptInputHeader,
  Attachments: PromptInputAttachments,
  Footer: PromptInputFooter,
  Tools: PromptInputTools,
  Actions: PromptInputActions,
});
