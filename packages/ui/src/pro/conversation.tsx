import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { ArrowDown } from "lucide-react";
import { cn } from "cn";
import { useStickToBottom, type StickToBottomInstance } from "use-stick-to-bottom";
import { Button, type ButtonProps } from "../components/button";
import { ConversationReadingContext } from "./shared/reading-context";
import type { ToolCallData } from "./tool-call";
import { ConversationCompaction } from "./conversation/compaction";
import { ConversationMessages } from "./conversation/render-messages";
import { useReadingPosition } from "./conversation/use-reading-position";
import type { ConversationProps, ConversationHistoryOptions } from "./conversation/types";
export type * from "./conversation/types";
export type { ConversationCompactionProps } from "./conversation/compaction";

type ConversationContextValue = {
  instance: StickToBottomInstance;
  hasUpdates: boolean;
  beginReading: () => void;
};
const ConversationContext = React.createContext<ConversationContextValue | null>(null);
function useConversation() {
  const context = React.useContext(ConversationContext);
  if (!context) throw new Error("Conversation parts must be used inside Conversation.");
  return context;
}

export type ConversationContentProps = React.ComponentPropsWithRef<"div"> & {
  viewportProps?: Omit<React.ComponentPropsWithRef<"div">, "children">;
};
export type ConversationScrollButtonProps = ButtonProps;

export type ConversationTurnProps = React.ComponentPropsWithRef<"section"> & {
  id: string;
  label: string;
};
export type ConversationHistoryProps = Omit<React.ComponentPropsWithRef<"div">, "children"> &
  ConversationHistoryOptions;

function ConversationRoot<Call extends ToolCallData>({
  initialScroll = "end",
  updateKey,
  turns,
  history,
  toolDisplay,
  reasoningDisplay,
  toolCallProps,
  children,
  className,
  ...props
}: ConversationProps<Call>) {
  const instance = useStickToBottom({
    initial: initialScroll === "end" ? "instant" : false,
    resize: "instant",
  });
  const reading = useReadingPosition(instance);
  const [hasUpdates, setHasUpdates] = React.useState(false);
  const previousUpdate = React.useRef(updateKey);
  // isAtBottom 返回值还包含“接近底部”；实际跟随锁以 state 为准。
  const following = instance.state.isAtBottom;
  React.useEffect(() => {
    if (following) setHasUpdates(false);
    else if (previousUpdate.current !== updateKey) setHasUpdates(true);
    previousUpdate.current = updateKey;
  }, [following, updateKey]);
  return (
    <ConversationReadingContext.Provider value={reading}>
      <ConversationContext.Provider
        value={{ instance, hasUpdates, beginReading: reading.beginReading }}
      >
        <div
          {...props}
          data-slot="conversation"
          className={cn("relative flex min-h-0 flex-1 flex-col overflow-hidden", className)}
        >
          {turns === undefined ? (
            children
          ) : (
            <>
              <ConversationContent>
                {history && <ConversationHistory {...history} />}
                {turns.map((turn) => (
                  <ConversationTurn key={turn.id} id={turn.id} label={turn.label}>
                    <ConversationMessages
                      messages={turn.messages}
                      toolDisplay={toolDisplay}
                      reasoningDisplay={reasoningDisplay}
                      toolCallProps={toolCallProps}
                    />
                  </ConversationTurn>
                ))}
              </ConversationContent>
              <ConversationScrollButton />
            </>
          )}
        </div>
      </ConversationContext.Provider>
    </ConversationReadingContext.Provider>
  );
}

function ConversationTurn({ label, className, ...props }: ConversationTurnProps) {
  return (
    <section
      {...props}
      aria-label={label}
      data-slot="conversation-turn"
      data-conversation-turn=""
      className={cn("flex min-w-0 flex-col gap-6", className)}
    />
  );
}

function ConversationHistory({ state, onLoad, className, ...props }: ConversationHistoryProps) {
  const { beginReading } = useConversation();
  return (
    <div
      {...props}
      data-slot="conversation-history"
      className={cn("flex justify-center", className)}
    >
      {state === "complete" ? (
        <p className="text-xs text-muted-foreground">已到最早记录</p>
      ) : (
        <Button
          variant="clear"
          color="default"
          size="sm"
          disabled={state === "loading"}
          onClick={() => {
            beginReading();
            onLoad();
          }}
        >
          {state === "loading" ? "正在加载" : state === "error" ? "加载失败，重试" : "加载较早记录"}
        </Button>
      )}
      <span className="sr-only" role="status">
        {state === "loading"
          ? "正在加载较早记录"
          : state === "error"
            ? "较早记录加载失败，可以重试"
            : state === "complete"
              ? "已到最早记录"
              : ""}
      </span>
    </div>
  );
}

function ConversationContent({
  ref,
  viewportProps = {},
  className,
  children,
  ...props
}: ConversationContentProps) {
  const {
    instance: { scrollRef, contentRef },
  } = useConversation();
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
  const { instance, hasUpdates } = useConversation();
  const { scrollToBottom, scrollRef } = instance;
  if (instance.state.isAtBottom) return null;
  const position = "absolute bottom-4 left-1/2 -translate-x-1/2";
  return (
    <Button
      variant="glass"
      color="default"
      size="sm"
      aria-label={hasUpdates ? "有新进展，回到最新" : "回到最新"}
      {...props}
      {...mergeProps<"button">(
        {
          onClick: (event) => {
            if (event.defaultPrevented) return;
            const animation = window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "instant"
              : "smooth";
            void scrollToBottom({ animation });
            if (event.detail === 0) scrollRef.current?.focus({ preventScroll: true });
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
          {hasUpdates ? "有新进展 · 回到最新" : "回到最新"}
        </>
      )}
    </Button>
  );
}

export const Conversation = Object.assign(ConversationRoot, {
  Content: ConversationContent,
  ScrollButton: ConversationScrollButton,
  Turn: ConversationTurn,
  History: ConversationHistory,
  Compaction: ConversationCompaction,
});
