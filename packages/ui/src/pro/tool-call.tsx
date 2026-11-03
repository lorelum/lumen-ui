import * as React from "react";
import {
  Accordion,
  type AccordionProps,
  type AccordionTriggerProps,
  type AccordionPanelProps,
} from "../components/accordion";
import { Status, type StatusState } from "../components/status";
import { CodeBlock, type CodeBlockProps } from "../components/code-block";

const ToolCallContext = React.createContext<StatusState>("waiting");
export type ToolCallProps = Omit<
  AccordionProps<string>,
  "value" | "defaultValue" | "onValueChange" | "multiple"
> & {
  status: StatusState;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};
export type ToolCallTriggerProps = AccordionTriggerProps;
export type ToolCallContentProps = AccordionPanelProps;
export type ToolCallInputProps = CodeBlockProps;
export type ToolCallOutputProps = CodeBlockProps;

function ToolCallRoot({
  status,
  open,
  defaultOpen = false,
  onOpenChange,
  children,
  ...props
}: ToolCallProps) {
  return (
    <ToolCallContext.Provider value={status}>
      <Accordion
        {...props}
        data-tool-call=""
        value={open === undefined ? undefined : open ? ["details"] : []}
        defaultValue={defaultOpen ? ["details"] : []}
        onValueChange={(value) => onOpenChange?.(value.includes("details"))}
      >
        <Accordion.Item value="details">{children}</Accordion.Item>
      </Accordion>
    </ToolCallContext.Provider>
  );
}
function ToolCallTrigger({ children, ...props }: ToolCallTriggerProps) {
  const status = React.useContext(ToolCallContext);
  return (
    <Accordion.Header>
      <Accordion.Trigger {...props}>
        <span className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="min-w-0 flex-1 truncate">{children}</span>
          <Status state={status} size="sm" variant="clear" />
        </span>
      </Accordion.Trigger>
    </Accordion.Header>
  );
}
function ToolCallInput({ filename = "输入", language = "json", ...props }: ToolCallInputProps) {
  return <CodeBlock {...props} filename={filename} language={language} />;
}
function ToolCallOutput({ filename = "输出", language = "json", ...props }: ToolCallOutputProps) {
  return <CodeBlock {...props} filename={filename} language={language} />;
}
export const ToolCall = Object.assign(ToolCallRoot, {
  Trigger: ToolCallTrigger,
  Content: Accordion.Panel,
  Input: ToolCallInput,
  Output: ToolCallOutput,
});
