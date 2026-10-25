import * as React from "react";
import type { TabsRoot } from "@base-ui/react/tabs";

type ScrollState = { overflowing: boolean; previous: boolean; next: boolean };
const empty: ScrollState = { overflowing: false, previous: false, next: false };

export function useTabsScroll(
  frameRef: React.RefObject<HTMLDivElement | null>,
  viewportRef: React.RefObject<HTMLDivElement | null>,
  contentRef: React.RefObject<HTMLDivElement | null>,
  enabled: boolean,
  orientation: TabsRoot.Orientation,
) {
  const [state, setState] = React.useState(empty);
  React.useEffect(() => {
    const frame = frameRef.current;
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!frame || !viewport || !content) return;
    const horizontal = orientation === "horizontal";
    const update = () => {
      const size = horizontal ? viewport.clientWidth : viewport.clientHeight;
      const extent = horizontal ? content.offsetWidth : content.offsetHeight;
      const overflowing = enabled && extent > size + 1;
      frame.dataset.overflowing = String(overflowing);
      const position = horizontal ? viewport.scrollLeft : viewport.scrollTop;
      const limit = horizontal
        ? viewport.scrollWidth - viewport.clientWidth
        : viewport.scrollHeight - viewport.clientHeight;
      const next = {
        overflowing,
        previous: overflowing && position > 1,
        next: overflowing && position < limit - 1,
      };
      frame.dataset.scrollPrevious = String(next.previous);
      frame.dataset.scrollNext = String(next.next);
      setState((old) =>
        old.overflowing === next.overflowing &&
        old.previous === next.previous &&
        old.next === next.next
          ? old
          : next,
      );
    };
    const reveal = (tab: HTMLElement | null) => {
      if (!enabled || !tab || frame.dataset.overflowing !== "true") return;
      const r = tab.getBoundingClientRect();
      const v = viewport.getBoundingClientRect();
      const start = horizontal ? r.left - v.left : r.top - v.top;
      const end = horizontal ? r.right - v.left : r.bottom - v.top;
      const size = horizontal ? viewport.clientWidth : viewport.clientHeight;
      const delta = start < 28 ? start - 28 : end > size - 28 ? end - size + 28 : 0;
      if (delta)
        viewport.scrollBy(
          horizontal ? { left: delta, behavior: "instant" } : { top: delta, behavior: "instant" },
        );
    };
    const resize = new ResizeObserver(() => {
      update();
      reveal(content.querySelector('[aria-selected="true"]'));
    });
    const observe = () => {
      resize.disconnect();
      resize.observe(viewport);
      resize.observe(content);
      content.querySelectorAll('[role="tab"]').forEach((tab) => resize.observe(tab));
    };
    const mutation = new MutationObserver((records) => {
      if (records.some((record) => record.type === "childList")) observe();
      update();
      reveal(content.querySelector('[aria-selected="true"]'));
    });
    const focus = (event: FocusEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.getAttribute("role") === "tab") reveal(target);
    };
    observe();
    update();
    reveal(content.querySelector('[aria-selected="true"]'));
    mutation.observe(content, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["aria-selected"],
    });
    viewport.addEventListener("scroll", update, { passive: true });
    content.addEventListener("focusin", focus);
    return () => {
      resize.disconnect();
      mutation.disconnect();
      viewport.removeEventListener("scroll", update);
      content.removeEventListener("focusin", focus);
    };
  }, [frameRef, viewportRef, contentRef, enabled, orientation]);

  const scroll = (direction: -1 | 1) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const horizontal = orientation === "horizontal";
    const distance = (horizontal ? viewport.clientWidth : viewport.clientHeight) * 0.7 * direction;
    const behavior = viewport.ownerDocument.defaultView?.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
      ? "instant"
      : "smooth";
    viewport.scrollBy(horizontal ? { left: distance, behavior } : { top: distance, behavior });
  };
  return { ...state, scroll };
}
