import type { ComponentPropsWithRef } from "react";
import { cn } from "cn";
import { ScrollArea } from "../../components/scroll-area";

export type PromptInputHeaderProps = ComponentPropsWithRef<"div">;
export type PromptInputAttachmentsProps = ComponentPropsWithRef<"div">;
export type PromptInputFooterProps = ComponentPropsWithRef<"div">;
export type PromptInputToolsProps = ComponentPropsWithRef<"div">;
export type PromptInputActionsProps = ComponentPropsWithRef<"div">;
export function PromptInputHeader({ className, ...props }: PromptInputHeaderProps) {
  return (
    <div
      {...props}
      data-slot="prompt-input-header"
      className={cn("relative z-1 min-w-0 px-4 pt-3 text-sm text-muted-foreground", className)}
    />
  );
}
export function PromptInputAttachments({
  className,
  children,
  ...props
}: PromptInputAttachmentsProps) {
  return (
    <div
      {...props}
      data-slot="prompt-input-attachments"
      className={cn("relative z-1 min-w-0 px-3 pt-3", className)}
    >
      <ScrollArea>
        <ScrollArea.Viewport>
          <ScrollArea.Content className="flex w-max min-w-full items-center gap-2 pb-1">
            {children}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
export function PromptInputFooter({ className, ...props }: PromptInputFooterProps) {
  return (
    <div
      {...props}
      data-slot="prompt-input-footer"
      className={cn(
        "relative z-1 flex min-w-0 flex-wrap items-end justify-between gap-2 px-3 pb-3",
        className,
      )}
    />
  );
}
export function PromptInputTools({ className, ...props }: PromptInputToolsProps) {
  return (
    <div
      {...props}
      data-slot="prompt-input-tools"
      className={cn("flex min-w-0 flex-1 basis-72 flex-wrap items-center gap-1", className)}
    />
  );
}
export function PromptInputActions({ className, ...props }: PromptInputActionsProps) {
  return (
    <div
      {...props}
      data-slot="prompt-input-actions"
      className={cn("ml-auto flex shrink-0 items-center gap-2", className)}
    />
  );
}
