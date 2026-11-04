import type * as React from "react";
import type { ToolCallProps } from "../tool-call";
import type { StatusState } from "../../components/status";
import type { MessageFrom } from "../message";

/** Presentation data; custom content and tool callbacks are not a persistence format. */
export type ConversationPart =
  | { id: string; type: "text"; text: string; streaming?: boolean }
  | {
      id: string;
      type: "reasoning";
      title: string;
      summary: string;
      status: StatusState;
      durationMs?: number;
    }
  | { id: string; type: "tools"; tools: ToolCallProps }
  | { id: string; type: "custom"; content: React.ReactNode };
export type ConversationMessageData = {
  id: string;
  from: MessageFrom;
  label?: string;
  parts: readonly ConversationPart[];
  actions?: React.ReactNode;
};
export type ConversationTurnData = {
  id: string;
  label: string;
  messages: readonly ConversationMessageData[];
};
export type ConversationHistoryState = "available" | "loading" | "error" | "complete";
export type ConversationHistoryOptions = {
  state: ConversationHistoryState;
  onLoad: () => void;
};
export type ConversationProps = Omit<React.ComponentPropsWithRef<"div">, "children"> & {
  initialScroll?: "end" | "preserve";
  updateKey?: string | number;
} & (
    | {
        turns: readonly ConversationTurnData[];
        history?: ConversationHistoryOptions;
        children?: never;
      }
    | { turns?: never; history?: never; children: React.ReactNode }
  );
