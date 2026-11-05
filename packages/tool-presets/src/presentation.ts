import { parseDiffFromFile, parsePatchFiles, type FileDiffMetadata } from "@pierre/diffs";
import type { ToolCallData, ToolCallMetadata } from "@lorelum/lumen-ui/pro/tool-call";
import type { EditSource, ToolPreset } from "./types";

export type EditPresentation =
  | { valid: true; files: FileDiffMetadata[]; additions: number; deletions: number }
  | { valid: false; patch: string };

export interface PresetPresentation {
  preset: ToolPreset | undefined;
  metadata: ToolCallMetadata;
  paths?: string[];
  edit?: EditPresentation;
}

function basename(path: string) {
  return path.split(/[\\/]/).filter(Boolean).at(-1) ?? path;
}

function deriveEdit(source: EditSource): EditPresentation {
  try {
    const files =
      source.kind === "patch"
        ? parsePatchFiles(source.patch, { throwOnError: true }).flatMap((patch) => patch.files)
        : source.files.map(({ path, before, after }) =>
            parseDiffFromFile({ name: path, contents: before }, { name: path, contents: after }),
          );
    if (
      source.kind === "patch" &&
      (files.length === 0 ||
        files.some(
          (file) =>
            file.type === "change" &&
            file.hunks.length === 0 &&
            !(file.mode && file.prevMode && file.mode !== file.prevMode),
        ))
    )
      return { valid: false, patch: source.patch };
    let additions = 0;
    let deletions = 0;
    for (const file of files) {
      for (const hunk of file.hunks) {
        additions += hunk.additionLines;
        deletions += hunk.deletionLines;
      }
    }
    return { valid: true, files, additions, deletions };
  } catch (error) {
    if (source.kind !== "patch") throw error;
    return { valid: false, patch: source.patch };
  }
}

export function derivePresentation(
  call: ToolCallData,
  preset: ToolPreset | undefined,
): PresetPresentation {
  let metadata: ToolCallMetadata = { hasDetails: false };
  let paths: string[] | undefined;
  let edit: EditPresentation | undefined;
  switch (preset?.kind) {
    case "read":
      paths = [preset.path];
      metadata = {
        target: basename(preset.path),
        activity: { kind: "read", resources: paths },
        hasDetails: preset.content !== undefined,
      };
      break;
    case "edit":
      edit = deriveEdit(preset.source);
      paths = edit.valid ? edit.files.map((file) => file.name) : undefined;
      metadata = {
        target: paths?.length
          ? `${basename(paths[0]!)}${paths.length > 1 ? ` 及其他 ${paths.length - 1} 个文件` : ""}`
          : undefined,
        activity: { kind: "edit", resources: paths },
        hasDetails: !edit.valid || edit.files.length > 0,
      };
      break;
    case "command":
      metadata = {
        target: preset.command,
        activity: { kind: "command", count: preset.count },
        hasDetails: preset.output !== undefined || preset.exitCode !== undefined,
      };
      break;
    case "custom":
      metadata = {
        hasDetails: preset.details != null && typeof preset.details !== "boolean",
        ...preset.metadata,
      };
      break;
  }
  return { preset, metadata: { ...metadata, ...call.metadata }, paths, edit };
}

/** Match ToolCall's latest snapshot semantics before invoking the host adapter. */
export function derivePresentations<Call extends ToolCallData>(
  calls: readonly Call[],
  getPreset: (call: Call) => ToolPreset | undefined,
) {
  const latest = new Map(calls.map((call) => [call.id, call]));
  return new Map(
    Array.from(latest, ([id, call]) => [id, derivePresentation(call, getPreset(call))]),
  );
}
