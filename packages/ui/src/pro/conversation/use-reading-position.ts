import * as React from "react";
import type { StickToBottomInstance } from "use-stick-to-bottom";

type Anchor = { element: HTMLElement; offset: number };

/** Preserve an existing visible turn when earlier turns are inserted. */
export function useReadingPosition(instance: StickToBottomInstance) {
  const anchor = React.useRef<Anchor | null>(null);
  const firstTurn = React.useRef<HTMLElement | null>(null);
  const capture = React.useCallback(() => {
    const viewport = instance.scrollRef.current;
    if (!viewport) return;
    const top = viewport.getBoundingClientRect().top;
    const turns = viewport.querySelectorAll<HTMLElement>("[data-conversation-turn]");
    const element = Array.from(turns).find((turn) => turn.getBoundingClientRect().bottom > top);
    anchor.current = element
      ? { element, offset: element.getBoundingClientRect().top - top }
      : null;
  }, [instance.scrollRef]);

  React.useLayoutEffect(() => {
    const viewport = instance.scrollRef.current;
    if (!viewport) return;
    const nextFirst = viewport.querySelector<HTMLElement>("[data-conversation-turn]");
    const previous = firstTurn.current;
    if (
      previous &&
      nextFirst !== previous &&
      previous.isConnected &&
      anchor.current?.element.isConnected
    ) {
      instance.stopScroll();
      const { element, offset } = anchor.current;
      viewport.scrollTop +=
        element.getBoundingClientRect().top - viewport.getBoundingClientRect().top - offset;
    }
    firstTurn.current = nextFirst;
    capture();
  });

  React.useEffect(() => {
    const viewport = instance.scrollRef.current;
    if (!viewport) return;
    viewport.addEventListener("scroll", capture, { passive: true });
    capture();
    return () => viewport.removeEventListener("scroll", capture);
  }, [capture, instance.scrollRef]);

  const beginReading = React.useCallback(() => {
    instance.stopScroll();
    capture();
  }, [instance.stopScroll, capture]);
  return React.useMemo(() => ({ beginReading }), [beginReading]);
}
