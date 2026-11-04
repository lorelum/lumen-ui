import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { Check, Copy } from "lucide-react";
import { cn } from "cn";
import { Button, type ButtonProps } from "../components/button";
import { controlMaterial, useLumenTheme, type MaterialInput } from "../themes";
import { useSurfaceMaterial } from "../components/shared/use-surface-material";

export type MessageFrom = "user" | "assistant" | "system";
export type MessageProps = React.ComponentPropsWithRef<"article"> & { from: MessageFrom };
export type MessageHeaderProps = React.ComponentPropsWithRef<"div">;
export type MessageContentProps = React.ComponentPropsWithRef<"div"> & {
  variant?: "plain" | "bubble";
  material?: MaterialInput;
};
export type MessageBodyProps = React.ComponentPropsWithRef<"div">;
export type MessageActionsProps = React.ComponentPropsWithRef<"div">;
export type MessageCopyProps = Omit<ButtonProps, "value"> & { value: string };

function MessageRoot({ from, className, ...props }: MessageProps) {
  return (
    <article
      {...props}
      data-slot="message"
      data-from={from}
      className={cn("group/message flex min-w-0 flex-col gap-2", className)}
    />
  );
}
function MessageHeader({ className, ...props }: MessageHeaderProps) {
  return (
    <div
      {...props}
      data-slot="message-header"
      className={cn(
        "flex items-center gap-2 text-xs text-muted-foreground group-data-[from=user]/message:self-end",
        className,
      )}
    />
  );
}
function MessageContent({
  className,
  style,
  variant = "plain",
  material,
  ...props
}: MessageContentProps) {
  const { theme, mode } = useLumenTheme();
  const bubble = variant === "bubble" || material !== undefined;
  const {
    className: surfaceClass,
    style: surfaceStyle,
    ...surface
  } = useSurfaceMaterial(
    material ?? (bubble ? controlMaterial("flat", "default", theme, mode) : undefined),
    { interactive: false, shadow: "none" },
  );
  return (
    <div
      {...mergeProps<"div">(surface, props)}
      data-slot="message-content"
      data-variant={bubble ? "bubble" : "plain"}
      className={cn(
        surfaceClass,
        "min-w-0 max-w-full text-sm leading-7 [overflow-wrap:anywhere] group-data-[from=user]/message:max-w-[90%] group-data-[from=user]/message:self-end",
        bubble && "rounded-xl px-4 py-2.5",
        className,
      )}
      style={{ ...surfaceStyle, ...style }}
    />
  );
}
function MessageBody({ className, ...props }: MessageBodyProps) {
  return (
    <div
      {...props}
      data-slot="message-body"
      className={cn("flex min-w-0 flex-col gap-4", className)}
    />
  );
}
function MessageActions({ className, ...props }: MessageActionsProps) {
  return (
    <div
      {...props}
      data-slot="message-actions"
      className={cn(
        "flex flex-wrap items-center gap-2 group-data-[from=user]/message:self-end",
        className,
      )}
    />
  );
}
function MessageCopy({ value, onClick, children, ...props }: MessageCopyProps) {
  const [result, setResult] = React.useState<{ value: string; status: "copied" | "error" }>();
  const status = result?.value === value ? result.status : undefined;
  React.useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(undefined), 2500);
    return () => clearTimeout(timer);
  }, [result]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setResult({ value, status: "copied" });
    } catch {
      setResult({ value, status: "error" });
    }
  }
  return (
    <>
      <Button
        variant="glass"
        color="default"
        size="icon-xs"
        aria-label={status === "copied" ? "已复制消息" : "复制消息"}
        {...props}
        {...mergeProps<"button">(
          {
            onClick: (event) => {
              if (!event.defaultPrevented) void copy();
            },
          },
          { onClick },
        )}
        data-message-copy=""
      >
        {children ??
          (status === "copied" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />)}
      </Button>
      {status === "error" && (
        <span role="status" className="text-xs text-destructive">
          复制失败，请重试
        </span>
      )}
    </>
  );
}
export const Message = Object.assign(MessageRoot, {
  Header: MessageHeader,
  Content: MessageContent,
  Body: MessageBody,
  Actions: MessageActions,
  Copy: MessageCopy,
});
