import type * as React from "react";
import type { ToolCallData, ToolCallProps } from "../tool-call";
import type { ReasoningProps } from "../reasoning";
import type { ConversationCompactionProps } from "./compaction";
import type { MessageFrom } from "../message";

/** Presentation data; custom content and tool callbacks are not a persistence format. */
export type ConversationPart<Call extends ToolCallData = ToolCallData> =
  | { id: string; type: "text"; text: string; streaming?: boolean }
  | { id: string; type: "reasoning"; reasoning: ReasoningProps }
  | { id: string; type: "tool"; call: Call }
  | { id: string; type: "compaction"; status: ConversationCompactionProps["status"] }
  | { id: string; type: "custom"; content: React.ReactNode };
export type ConversationMessageData<Call extends ToolCallData = ToolCallData> = {
  id: string;
  from: MessageFrom;
  label?: string;
  parts: readonly ConversationPart<Call>[];
  actions?: React.ReactNode;
};
export type ConversationTurnData<Call extends ToolCallData = ToolCallData> = {
  id: string;
  label: string;
  messages: readonly ConversationMessageData<Call>[];
};
export type ConversationToolOptions<Call extends ToolCallData = ToolCallData> = {
  toolDisplay?: "grouped" | "individual";
  reasoningDisplay?: "visible" | "hidden";
  toolCallProps?: Omit<ToolCallProps<Call>, "calls">;
};
export type ConversationHistoryState = "available" | "loading" | "error" | "complete";
export type ConversationHistoryOptions = {
  state: ConversationHistoryState;
  onLoad: () => void;
};
export type ConversationProps<Call extends ToolCallData = ToolCallData> = Omit<
  React.ComponentPropsWithRef<"div">,
  "children"
> & {
  initialScroll?: "end" | "preserve";
  updateKey?: string | number;
} & (
    | {
        turns: readonly ConversationTurnData<Call>[];
        history?: ConversationHistoryOptions;
        toolDisplay?: ConversationToolOptions<Call>["toolDisplay"];
        reasoningDisplay?: ConversationToolOptions<Call>["reasoningDisplay"];
        toolCallProps?: ConversationToolOptions<Call>["toolCallProps"];
        children?: never;
      }
    | {
        turns?: never;
        history?: never;
        reasoningDisplay?: never;
        toolDisplay?: never;
        toolCallProps?: never;
        children: React.ReactNode;
      }
  );
