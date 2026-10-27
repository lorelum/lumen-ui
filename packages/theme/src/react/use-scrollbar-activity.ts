import { useEffect } from "react";

type ScrollActivity = {
  timer: ReturnType<typeof setTimeout>;
  frame?: number;
};

function milliseconds(value: string) {
  const number = Number.parseFloat(value);
  return Number.isFinite(number)
    ? Math.max(0, value.trim().endsWith("ms") ? number : number * 1000)
    : 0;
}

/** Observe native scrolling without intercepting input or owning scroll position. */
export function useScrollbarActivity(root: HTMLElement | null) {
  useEffect(() => {
    if (!root) return;
    const active = new Map<HTMLElement, ScrollActivity>();
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    root.setAttribute("data-lumen-scrollbars", "");

    function clear(element: HTMLElement, activity: ScrollActivity) {
      clearTimeout(activity.timer);
      if (activity.frame !== undefined) cancelAnimationFrame(activity.frame);
      element.style.removeProperty("--lumen-scrollbar-opacity");
      active.delete(element);
    }

    function onScroll(event: Event) {
      const element = event.target;
      if (!(element instanceof HTMLElement) || element.closest("[data-lumen-scrollbars]") !== root)
        return;
      const previous = active.get(element);
      if (previous) clear(element, previous);
      element.style.setProperty("--lumen-scrollbar-opacity", "1");
      const styles = getComputedStyle(element);
      const delay = milliseconds(styles.getPropertyValue("--scrollbar-hide-delay"));
      const duration = reducedMotion.matches
        ? 0
        : milliseconds(styles.getPropertyValue("--scrollbar-fade-duration"));
      const activity: ScrollActivity = {
        timer: setTimeout(() => {
          if (!duration) {
            clear(element, activity);
            return;
          }
          const start = performance.now();
          const fade = (now: number) => {
            const opacity = Math.max(0, 1 - (now - start) / duration);
            element.style.setProperty("--lumen-scrollbar-opacity", String(opacity));
            if (opacity > 0) activity.frame = requestAnimationFrame(fade);
            else clear(element, activity);
          };
          activity.frame = requestAnimationFrame(fade);
        }, delay),
      };
      active.set(element, activity);
    }

    root.addEventListener("scroll", onScroll, { capture: true, passive: true });
    return () => {
      root.removeEventListener("scroll", onScroll, true);
      root.removeAttribute("data-lumen-scrollbars");
      for (const [element, activity] of active) clear(element, activity);
    };
  }, [root]);
}
