import { useSurfaceMaterial } from "./shared/use-surface-material";
import { useId, useRef, useState, type ComponentProps } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { Upload } from "lucide-react";
import { cn } from "cn";
import { controlMaterial, type MaterialInput } from "../themes";
import { validateFiles, type DropzoneRejection } from "./dropzone/validate-files";

export type { DropzoneRejection, DropzoneRejectionCode } from "./dropzone/validate-files";
export type DropzoneProps = Omit<
  ComponentProps<"button">,
  "onChange" | "value" | "defaultValue" | "name" | "type"
> & {
  accept?: string;
  multiple?: boolean;
  maxSize?: number;
  maxFiles?: number;
  material?: MaterialInput;
  onFilesSelect?: (files: File[]) => void;
  onReject?: (rejections: DropzoneRejection[]) => void;
};

function DropzoneRoot({
  accept,
  multiple = false,
  maxSize,
  maxFiles,
  material,
  onFilesSelect,
  onReject,
  disabled = false,
  className,
  style,
  children,
  ...props
}: DropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const dragDepth = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [rejections, setRejections] = useState<DropzoneRejection[]>([]);
  const errorId = useId();
  const {
    className: surfaceClassName,
    style: surfaceStyle,
    ...surface
  } = useSurfaceMaterial(material ?? controlMaterial("glass"), {
    interactive: false,
    shadow: "sm",
  });
  const select = (files: File[]) => {
    if (disabled || files.length === 0) return;
    const result = validateFiles(files, { accept, multiple, maxSize, maxFiles });
    setRejections(result.rejected);
    if (result.rejected.length) onReject?.(result.rejected);
    if (result.accepted.length) onFilesSelect?.(result.accepted);
  };
  return (
    <div className="w-full min-w-0">
      <button
        {...mergeProps<"button">(
          surface,
          {
            onClick: () => inputRef.current?.click(),
            onDragEnter: (event) => {
              if (disabled || !event.dataTransfer.types.includes("Files")) return;
              event.preventDefault();
              dragDepth.current += 1;
              setDragging(true);
            },
            onDragOver: (event) => {
              if (!event.dataTransfer.types.includes("Files")) return;
              event.preventDefault();
              event.dataTransfer.dropEffect = disabled ? "none" : "copy";
            },
            onDragLeave: (event) => {
              event.preventDefault();
              dragDepth.current = Math.max(0, dragDepth.current - 1);
              if (dragDepth.current === 0) setDragging(false);
            },
            onDrop: (event) => {
              event.preventDefault();
              dragDepth.current = 0;
              setDragging(false);
              select(Array.from(event.dataTransfer.files));
            },
          },
          props,
        )}
        type="button"
        disabled={disabled}
        aria-describedby={
          [props["aria-describedby"], rejections.length ? errorId : undefined]
            .filter(Boolean)
            .join(" ") || undefined
        }
        aria-invalid={rejections.length ? true : props["aria-invalid"]}
        data-slot="dropzone"
        data-lumen-action=""
        data-dragging={dragging && !disabled ? "" : undefined}
        className={cn(
          surfaceClassName,
          "group/dropzone relative flex w-full flex-col items-center justify-center gap-2 rounded-2xl px-6 py-8 text-center outline-none transition-[outline-color] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-dragging:outline-2 data-dragging:outline-offset-2 data-dragging:outline-ring disabled:opacity-50 motion-reduce:transition-none",
          className,
        )}
        style={{ ...surfaceStyle, ...style }}
      >
        {children ?? (
          <>
            <Upload aria-hidden="true" className="mb-2 size-6 text-muted-foreground" />
            <DropzoneTitle>点击选择或拖入文件</DropzoneTitle>
            <DropzoneDescription>松开后添加文件</DropzoneDescription>
          </>
        )}
      </button>
      <input
        ref={inputRef}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(event) => {
          select(Array.from(event.currentTarget.files ?? []));
          event.currentTarget.value = "";
        }}
      />
      <div id={errorId} aria-live="polite" aria-atomic="true">
        {rejections.length > 0 && (
          <ul className="mt-3 space-y-1 text-sm text-destructive">
            {rejections.map(({ file, message }, index) => (
              <li key={`${file.name}-${index}`} className="break-words">
                {file.name}：{message}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export type DropzoneTitleProps = ComponentProps<"span">;
function DropzoneTitle({ className, ...props }: DropzoneTitleProps) {
  return (
    <span {...props} data-slot="dropzone-title" className={cn("text-sm font-medium", className)} />
  );
}
export type DropzoneDescriptionProps = ComponentProps<"span">;
function DropzoneDescription({ className, ...props }: DropzoneDescriptionProps) {
  return (
    <span
      {...props}
      data-slot="dropzone-description"
      className={cn("text-sm text-muted-foreground", className)}
    />
  );
}
export const Dropzone = /* @__PURE__ */ Object.assign(DropzoneRoot, {
  Title: DropzoneTitle,
  Description: DropzoneDescription,
});
