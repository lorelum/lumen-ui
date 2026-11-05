import type { ReactNode } from "react";
import type { ToolCallData, ToolCallMetadata } from "@lorelum/lumen-ui/pro/tool-call";
import type { FileDiffOptions } from "@pierre/diffs/react";

export type EditSource =
  | { kind: "patch"; patch: string }
  | { kind: "files"; files: readonly { path: string; before: string; after: string }[] };

export type ToolPreset =
  | { kind: "read"; path: string; content?: string; language?: string }
  | { kind: "edit"; source: EditSource }
  | { kind: "command"; command: string; output?: string; exitCode?: number; count?: number }
  | { kind: "custom"; header?: ReactNode; details?: ReactNode; metadata?: ToolCallMetadata };

export interface ToolPresetOptions<Call extends ToolCallData> {
  getPreset: (call: Call) => ToolPreset | undefined;
  renderLabel?: (call: Call, preset: ToolPreset, defaultLabel: ReactNode) => ReactNode;
  renderDetails?: (call: Call, preset: ToolPreset, defaultDetails: ReactNode) => ReactNode;
  diffOptions?: FileDiffOptions<undefined, undefined>;
}
