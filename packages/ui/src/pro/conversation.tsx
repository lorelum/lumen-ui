import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { ArrowDown } from "lucide-react";
import { cn } from "cn";
import { useStickToBottom, type StickToBottomInstance } from "use-stick-to-bottom";
import { Button, type ButtonProps } from "../components/button";

const ConversationContext = React.createContext<StickToBottomInstance | null>(null);
function useConversation() {
  const context = React.useContext(ConversationContext);
  if (!context) throw new Error("Conversation 部件必须放在 Conversation 内。");
  return context;
}

export type ConversationProps = React.ComponentPropsWithRef<"div"> & {
  initialScroll?: "end" | "preserve";
};
export type ConversationContentProps = React.ComponentPropsWithRef<"div"> & {
  viewportProps?: Omit<React.ComponentPropsWithRef<"div">, "children">;
};
export type ConversationScrollButtonProps = ButtonProps;

function ConversationRoot({ initialScroll = "end", className, ...props }: ConversationProps) {
  const instance = useStickToBottom({
    initial: initialScroll === "end" ? "instant" : false,
    resize: "instant",
  });
  return (
    <ConversationContext.Provider value={instance}>
      <div
        {...props}
        data-slot="conversation"
        className={cn("relative flex min-h-0 flex-1 flex-col overflow-hidden", className)}
      />
    </ConversationContext.Provider>
  );
}

function ConversationContent({
  ref,
  viewportProps = {},
  className,
  children,
  ...props
}: ConversationContentProps) {
  const { scrollRef, contentRef } = useConversation();
  const content = useRender({
    defaultTagName: "div",
    ref: [ref ?? null, contentRef],
    props: {
      ...props,
      "data-slot": "conversation-content",
      className: cn("mx-auto flex w-full min-w-0 max-w-3xl flex-col gap-8 px-6 py-8", className),
      children,
    },
  });
  const { ref: viewportRef, className: viewportClassName, ...viewportRest } = viewportProps;
  return useRender({
    defaultTagName: "div",
    ref: [viewportRef ?? null, scrollRef],
    props: {
      role: "region",
      "aria-label": "对话消息",
      tabIndex: 0,
      ...viewportRest,
      "data-slot": "conversation-viewport",
      className: cn(
        "min-h-0 flex-1 overflow-y-auto outline-none [scrollbar-gutter:stable] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
        viewportClassName,
      ),
      children: content,
    },
  });
}

function ConversationScrollButton({
  onClick,
  children,
  className,
  ...props
}: ConversationScrollButtonProps) {
  const { isAtBottom, scrollToBottom } = useConversation();
  if (isAtBottom) return null;
  const position = "absolute bottom-4 left-1/2 -translate-x-1/2";
  return (
    <Button
      variant="glass"
      color="default"
      size="sm"
      aria-label="回到底部"
      {...props}
      {...mergeProps<"button">(
        {
          onClick: (event) => {
            if (event.defaultPrevented) return;
            const animation = window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "instant"
              : "smooth";
            void scrollToBottom({ animation });
          },
        },
        { onClick },
      )}
      className={
        typeof className === "function"
          ? (state) => cn(position, className(state))
          : cn(position, className)
      }
      data-conversation-scroll-button=""
    >
      {children ?? (
        <>
          <ArrowDown data-icon="inline-start" />
          回到底部
        </>
      )}
    </Button>
  );
}

export const Conversation = Object.assign(ConversationRoot, {
  Content: ConversationContent,
  ScrollButton: ConversationScrollButton,
});
