import * as React from "react";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import {
  CheckIcon,
  FileIcon,
  FileTextIcon,
  ImageIcon,
  Music2Icon,
  VideoIcon,
  XIcon,
  AlertCircleIcon,
} from "lucide-react";
import {
  controlMaterial,
  resolveMaterial,
  useLumenTheme,
  useMaterial,
  type MaterialInput,
  type MaterialColor,
} from "../themes";
import { Button, type ButtonProps } from "./button";
import { Progress } from "./progress";
import { Image } from "./image";

export interface AttachmentData {
  name: string;
  type?: string;
  size?: number;
  previewUrl?: string;
}
export type AttachmentState = "ready" | "uploading" | "complete" | "error";
export type AttachmentProps = Omit<React.ComponentProps<"div">, "color"> & {
  data: AttachmentData;
  status?: AttachmentState;
  progress?: number;
  error?: string;
  size?: "sm" | "default";
  variant?: "card" | "chip" | "thumbnail";
  material?: MaterialInput;
  color?: MaterialColor;
  onRemove?: () => void;
  onOpen?: () => void;
};
type AttachmentContextValue = Pick<
  AttachmentProps,
  "data" | "onRemove" | "onOpen" | "error" | "progress"
> & {
  status: AttachmentState;
  variant: NonNullable<AttachmentProps["variant"]>;
  size: NonNullable<AttachmentProps["size"]>;
  previewMaterial?: MaterialInput;
};
const AttachmentOpenContext = React.createContext(false);
const AttachmentContext = React.createContext<AttachmentContextValue | null>(null);
function useAttachment() {
  const context = React.useContext(AttachmentContext);
  if (!context) throw new Error("Attachment parts must be used inside Attachment.");
  return context;
}
function AttachmentRoot({
  data,
  status = "ready",
  progress,
  error,
  size = "default",
  variant = "card",
  material,
  color = "default",
  onRemove,
  onOpen,
  children,
  className,
  style,
  ...props
}: AttachmentProps) {
  const { theme, mode } = useLumenTheme();
  const selectedMaterial = material ?? controlMaterial("glass", color, theme, mode);
  const imageOwnsSurface = variant === "thumbnail" && Boolean(data.previewUrl);
  const surface = useMaterial(imageOwnsSurface ? undefined : selectedMaterial, {
    color: material ? color : undefined,
    surface: "control",
    shadow: "sm",
    interactive: false,
  });
  return (
    <AttachmentContext
      value={{
        data,
        status,
        progress,
        error,
        onRemove,
        onOpen,
        variant,
        size,
        previewMaterial: imageOwnsSurface
          ? {
              preset:
                typeof selectedMaterial === "string" ? selectedMaterial : selectedMaterial.preset,
              ...resolveMaterial(selectedMaterial, theme, mode, material ? color : undefined),
            }
          : undefined,
      }}
    >
      <div
        {...mergeProps<"div">(surface, props)}
        data-slot="attachment"
        data-status={status}
        data-size={size}
        data-variant={variant}
        title={props.title ?? (variant === "thumbnail" ? data.name : undefined)}
        className={cn(
          surface.className,
          "group/attachment relative flex min-w-0 items-center text-sm",
          variant === "card" &&
            (size === "sm" ? "gap-1.5 rounded-md p-1.5 pr-3" : "gap-2 rounded-lg p-2 pr-4"),
          variant === "chip" &&
            cn(
              "w-fit max-w-full gap-2 rounded-full",
              size === "sm" ? "px-2.5 py-1.5 text-xs" : "px-3 py-2",
            ),
          variant === "chip" && "has-data-[attachment-remove]:pr-9",
          variant === "card" &&
            (size === "sm"
              ? "has-data-[attachment-remove]:pr-9"
              : "has-data-[attachment-remove]:pr-10"),
          variant === "thumbnail" &&
            (size === "sm" ? "w-20 flex-col gap-2 rounded-xl" : "w-32 flex-col gap-2 rounded-xl"),
          className,
        )}
        style={{ ...surface.style, ...style }}
      >
        {children === undefined ? (
          <>
            <AttachmentMain>
              <AttachmentPreview />
              {variant !== "thumbnail" && (
                <AttachmentDetails>
                  <AttachmentName />
                  {variant === "card" && <AttachmentMeta />}
                  <AttachmentStatus />
                </AttachmentDetails>
              )}
            </AttachmentMain>
            {variant === "thumbnail" && <AttachmentStatus className="w-full px-1 pb-1" />}
            {onRemove && <AttachmentRemove />}
          </>
        ) : (
          children
        )}
      </div>
    </AttachmentContext>
  );
}
export type AttachmentPreviewProps = React.ComponentProps<"div">;
function AttachmentPreview({ className, children, ...props }: AttachmentPreviewProps) {
  const { data, onOpen, variant, size, previewMaterial } = useAttachment();
  const insideOpen = React.useContext(AttachmentOpenContext);
  const type = data.type ?? "";
  const Icon = type.startsWith("image/")
    ? ImageIcon
    : type.startsWith("audio/")
      ? Music2Icon
      : type.startsWith("video/")
        ? VideoIcon
        : type.startsWith("text/") || type === "application/pdf"
          ? FileTextIcon
          : FileIcon;
  const content =
    children ??
    (data.previewUrl ? (
      <Image
        src={data.previewUrl}
        alt={variant === "thumbnail" && !onOpen ? data.name : ""}
        fit="cover"
        aspectRatio={1}
        material={previewMaterial}
        fallback={<Icon aria-hidden="true" className="size-5" />}
        containerProps={{
          className: "size-full rounded-[inherit]",
        }}
      />
    ) : (
      <Icon aria-hidden="true" className="size-5" />
    ));
  const previewClass = cn(
    "flex shrink-0 items-center justify-center text-current",
    !data.previewUrl && "overflow-hidden",
    variant === "thumbnail"
      ? "aspect-square w-full rounded-[inherit]"
      : variant === "chip"
        ? "size-5 rounded bg-transparent [&_svg]:size-4"
        : size === "sm"
          ? "size-9 rounded-sm"
          : "size-12 rounded-sm",
    !data.previewUrl && variant !== "chip" && "bg-accent/50",
  );
  return (
    <div
      {...props}
      data-slot="attachment-preview"
      className={cn("shrink-0", variant === "thumbnail" && "w-full rounded-[inherit]", className)}
    >
      {onOpen && !insideOpen ? (
        <ButtonPrimitive
          className={cn(
            previewClass,
            "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring",
          )}
          aria-label={`打开 ${data.name}`}
          onClick={onOpen}
        >
          {content}
        </ButtonPrimitive>
      ) : (
        <div className={previewClass}>{content}</div>
      )}
    </div>
  );
}
function AttachmentMain({ children }: { children: React.ReactNode }) {
  const { onOpen, variant, size } = useAttachment();
  return onOpen ? (
    <AttachmentOpen>{children}</AttachmentOpen>
  ) : (
    <div
      className={cn(
        "flex min-w-0 flex-1 items-center gap-3",
        variant === "thumbnail" && "w-full rounded-[inherit]",
        (variant === "chip" || size === "sm") && "gap-2",
        variant === "card" && (size === "sm" ? "gap-1.5" : "gap-2"),
      )}
    >
      {children}
    </div>
  );
}
export type AttachmentOpenProps = ButtonPrimitive.Props;
function AttachmentOpen({ className, onClick, children, ...props }: AttachmentOpenProps) {
  const { data, onOpen, variant, size } = useAttachment();
  const base = cn(
    "flex min-w-0 items-center gap-3 text-left text-inherit",
    variant === "thumbnail" ? "w-full rounded-[inherit]" : "flex-1 rounded-md",
    (variant === "chip" || size === "sm") && "gap-2",
    variant === "card" && (size === "sm" ? "gap-1.5" : "gap-2"),
  );
  return (
    <AttachmentOpenContext value={true}>
      <ButtonPrimitive
        aria-label={`打开 ${data.name}`}
        {...props}
        className={
          typeof className === "function"
            ? (state) =>
                cn(
                  base,
                  "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  className(state),
                )
            : cn(
                base,
                "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring",
                className,
              )
        }
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) onOpen?.();
        }}
      >
        {children}
      </ButtonPrimitive>
    </AttachmentOpenContext>
  );
}
export type AttachmentDetailsProps = React.ComponentProps<"div">;
function AttachmentDetails({ className, ...props }: AttachmentDetailsProps) {
  return (
    <div
      {...props}
      data-slot="attachment-details"
      className={cn("flex min-w-0 flex-1 flex-col gap-0.5", className)}
    />
  );
}
export type AttachmentNameProps = React.ComponentProps<"div">;
function AttachmentName({ className, children, ...props }: AttachmentNameProps) {
  const { data } = useAttachment();
  return (
    <div
      title={data.name}
      {...props}
      data-slot="attachment-name"
      className={cn("truncate font-medium", className)}
    >
      {children ?? data.name}
    </div>
  );
}
function fileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  const unit = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), 3);
  return `${Number((bytes / 1024 ** unit).toFixed(1))} ${["B", "KB", "MB", "GB"][unit]}`;
}
export type AttachmentMetaProps = React.ComponentProps<"div">;
function AttachmentMeta({ className, children, ...props }: AttachmentMetaProps) {
  const { data } = useAttachment();
  const extension = data.name.includes(".") ? data.name.split(".").pop()?.toUpperCase() : undefined;
  const type = extension || data.type || "文件";
  return (
    <div
      {...props}
      data-slot="attachment-meta"
      className={cn("truncate text-xs opacity-60", className)}
    >
      {children ??
        [
          type,
          data.size !== undefined && Number.isFinite(data.size) && data.size >= 0
            ? fileSize(data.size)
            : undefined,
        ]
          .filter(Boolean)
          .join(" · ")}
    </div>
  );
}
export type AttachmentStatusProps = React.ComponentProps<"div">;
function AttachmentStatus({ className, children, ...props }: AttachmentStatusProps) {
  const { data, status, progress, error } = useAttachment();
  if (status === "ready" && children === undefined) return null;
  const value =
    progress === undefined || !Number.isFinite(progress)
      ? null
      : Math.min(100, Math.max(0, progress));
  return (
    <div
      {...props}
      data-slot="attachment-status"
      role="status"
      className={cn("mt-1 min-w-0 text-xs", status === "error" && "text-destructive", className)}
    >
      {children ??
        (status === "uploading" ? (
          <div className="flex flex-col gap-1.5">
            <span className="opacity-70">上传中{value !== null && ` · ${Math.round(value)}%`}</span>
            <Progress size="sm" value={value} aria-label={`${data.name} 上传进度`} />
          </div>
        ) : (
          <span className="flex items-center gap-1">
            {status === "error" ? (
              <AlertCircleIcon aria-hidden="true" className="size-3" />
            ) : (
              <CheckIcon aria-hidden="true" className="size-3" />
            )}
            {status === "error" ? error || "上传失败" : "已上传"}
          </span>
        ))}
    </div>
  );
}
export type AttachmentRemoveProps = ButtonProps;
function AttachmentRemove({ onClick, children, className, ...props }: AttachmentRemoveProps) {
  const { data, onRemove, variant, size } = useAttachment();
  const base = cn(
    "pointer-events-none absolute z-10 opacity-0 transition-opacity group-hover/attachment:pointer-events-auto group-hover/attachment:opacity-100 group-focus-within/attachment:pointer-events-auto group-focus-within/attachment:opacity-100 motion-reduce:transition-none",
    variant === "chip" && "right-1 top-1/2 -translate-y-1/2",
    variant === "card" && cn("top-1/2 -translate-y-1/2", size === "sm" ? "right-1.5" : "right-2"),
    variant === "thumbnail" && (size === "sm" ? "right-1.5 top-1.5" : "right-2 top-2"),
  );
  return (
    <Button
      variant={variant === "thumbnail" ? "glass" : "flat"}
      color="default"
      size="icon-xs"
      className={
        typeof className === "function"
          ? (state) => cn(base, className(state))
          : cn(base, className)
      }
      aria-label={`移除 ${data.name}`}
      data-attachment-remove=""
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onRemove?.();
      }}
    >
      {children ?? <XIcon aria-hidden="true" />}
    </Button>
  );
}
export const Attachment = Object.assign(AttachmentRoot, {
  Preview: AttachmentPreview,
  Open: AttachmentOpen,
  Details: AttachmentDetails,
  Name: AttachmentName,
  Meta: AttachmentMeta,
  Status: AttachmentStatus,
  Remove: AttachmentRemove,
});
