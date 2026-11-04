import type { ReactNode } from "react";

export type ToolCallStatus =
  | "input-streaming"
  | "waiting"
  | "running"
  | "completed"
  | "failed"
  | "cancelled";

export type ToolActivity =
  | { kind: "read" | "edit"; resources?: readonly string[] }
  | { kind: "command" | "web-search" | "search"; count?: number };

export interface ToolCallMetadata {
  label?: string;
  target?: string;
  icon?: ReactNode;
  actor?: string;
  hasDetails?: boolean;
  integration?: string;
  activity?: ToolActivity;
}

export interface ToolCallData<Input = unknown, Output = unknown> {
  id: string;
  toolName: string;
  status: ToolCallStatus;
  input?: Input;
  inputText?: string;
  output?: Output;
  error?: string;
  durationMs?: number;
  metadata?: ToolCallMetadata;
}

export type ToolCallMetadataResolver<Call extends ToolCallData = ToolCallData> = (
  call: Call,
) => ToolCallMetadata | undefined;

export interface ResolvedToolCall<Call extends ToolCallData = ToolCallData> {
  call: Call;
  metadata: ToolCallMetadata;
}
