import type { ReactNode } from "react";
import { FileText, FilePenLine, Terminal, Globe, Search, Plug, Wrench } from "lucide-react";
import type { ToolCallMetadata } from "./types";
export function ToolCallIcon({
  children,
  metadata,
}: {
  children?: ReactNode;
  metadata?: ToolCallMetadata;
}) {
  const kind = metadata?.activity?.kind;
  const Icon =
    kind === "read"
      ? FileText
      : kind === "edit"
        ? FilePenLine
        : kind === "command"
          ? Terminal
          : kind === "web-search"
            ? Globe
            : kind === "search"
              ? Search
              : metadata?.integration
                ? Plug
                : Wrench;
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-4 shrink-0 items-center justify-center [&_svg]:size-4"
    >
      {children ?? metadata?.icon ?? <Icon />}
    </span>
  );
}
