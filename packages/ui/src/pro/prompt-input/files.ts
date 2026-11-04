import { useRef, useState, type ClipboardEvent, type DragEvent } from "react";
import type { PromptInputFilesCallback } from "./context";

export function usePromptFiles(
  onFilesSelect: PromptInputFilesCallback | undefined,
  disabled: boolean,
) {
  const depth = useRef(0);
  const [over, setOver] = useState(false);
  const isFileDrag = (event: DragEvent<HTMLFormElement>) =>
    event.dataTransfer.types.includes("Files");
  return {
    dragging: over && !disabled && Boolean(onFilesSelect),
    handlers: {
      onDragEnter(event: DragEvent<HTMLFormElement>) {
        if (event.defaultPrevented || !onFilesSelect || !isFileDrag(event)) return;
        event.preventDefault();
        if (disabled) return;
        depth.current += 1;
        setOver(true);
      },
      onDragOver(event: DragEvent<HTMLFormElement>) {
        if (event.defaultPrevented || !onFilesSelect || !isFileDrag(event)) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = disabled ? "none" : "copy";
      },
      onDragLeave(event: DragEvent<HTMLFormElement>) {
        if (!onFilesSelect || !isFileDrag(event)) return;
        depth.current = Math.max(0, depth.current - 1);
        if (depth.current === 0) setOver(false);
      },
      onDrop(event: DragEvent<HTMLFormElement>) {
        depth.current = 0;
        setOver(false);
        if (event.defaultPrevented || !onFilesSelect || !isFileDrag(event)) return;
        event.preventDefault();
        if (disabled) return;
        const files = Array.from(event.dataTransfer.files);
        if (files.length) onFilesSelect(files, { source: "drop" });
      },
      onPaste(event: ClipboardEvent<HTMLFormElement>) {
        if (event.defaultPrevented || !onFilesSelect) return;
        const files = Array.from(event.clipboardData.files);
        if (!files.length) return;
        if (!event.clipboardData.getData("text/plain")) event.preventDefault();
        if (!disabled) onFilesSelect(files, { source: "paste" });
      },
    },
  };
}
