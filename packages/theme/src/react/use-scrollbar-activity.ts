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

type ThumbHover = { x: number; y: number; frame?: number };

/** Match the fixed custom track and its explicit 24px minimum thumb. */
function thumbAt(element: HTMLElement, clientX: number, clientY: number) {
  if (element.scrollWidth <= element.clientWidth && element.scrollHeight <= element.clientHeight)
    return { x: 0, y: 0 };
  const rect = element.getBoundingClientRect();
  const styles = getComputedStyle(element);
  const x = (clientX - rect.left) * (element.offsetWidth / rect.width);
  const y = (clientY - rect.top) * (element.offsetHeight / rect.height);
  const borderLeft = Number.parseFloat(styles.borderLeftWidth) || 0;
  const borderRight = Number.parseFloat(styles.borderRightWidth) || 0;
  const borderBottom = Number.parseFloat(styles.borderBottomWidth) || 0;
  const rtl = styles.direction === "rtl";
  const width = element.offsetWidth - element.clientWidth - borderLeft - borderRight;
  const height = element.offsetHeight - element.clientHeight - element.clientTop - borderBottom;
  const left = rtl ? borderLeft : element.clientLeft + element.clientWidth;
  const top = element.clientTop + element.clientHeight;
  const thumbHeight = Math.min(
    element.clientHeight,
    Math.max(24, element.clientHeight ** 2 / element.scrollHeight),
  );
  const thumbWidth = Math.min(
    element.clientWidth,
    Math.max(24, element.clientWidth ** 2 / element.scrollWidth),
  );
  const thumbTop =
    element.clientTop +
    ((element.clientHeight - thumbHeight) * element.scrollTop) /
      (element.scrollHeight - element.clientHeight);
  const scrollLeft = rtl
    ? element.scrollWidth - element.clientWidth + element.scrollLeft
    : element.scrollLeft;
  const thumbLeft =
    element.clientLeft +
    ((element.clientWidth - thumbWidth) * scrollLeft) / (element.scrollWidth - element.clientWidth);
  return {
    x:
      height > 0 && y >= top && y < top + height && x >= thumbLeft && x <= thumbLeft + thumbWidth
        ? 1
        : 0,
    y:
      width > 0 && x >= left && x < left + width && y >= thumbTop && y <= thumbTop + thumbHeight
        ? 1
        : 0,
  };
}

/** Observe native scrolling without intercepting input or owning scroll position. */
export function useScrollbarActivity(root: HTMLElement | null) {
  useEffect(() => {
    if (!root) return;
    const active = new Map<HTMLElement, ScrollActivity>();
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    root.setAttribute("data-lumen-scrollbars", "");
    const hover = new Map<HTMLElement, ThumbHover>();
    let hovered: HTMLElement | null = null;
    let hoveredAxes = { x: 0, y: 0 };
    let pointer: { x: number; y: number } | null = null;

    function animateHover(element: HTMLElement, target: { x: number; y: number }) {
      const state = hover.get(element) ?? { x: 0, y: 0 };
      if (state.frame !== undefined) cancelAnimationFrame(state.frame);
      hover.set(element, state);
      const from = { x: state.x, y: state.y };
      const duration = reducedMotion.matches
        ? 0
        : milliseconds(getComputedStyle(element).getPropertyValue("--scrollbar-hover-duration"));
      const start = performance.now();
      const update = (now: number) => {
        const progress = duration ? Math.min(1, (now - start) / duration) : 1;
        const eased = progress * progress * (3 - 2 * progress);
        state.x = from.x + (target.x - from.x) * eased;
        state.y = from.y + (target.y - from.y) * eased;
        element.style.setProperty("--lumen-scrollbar-hover-x", String(state.x));
        element.style.setProperty("--lumen-scrollbar-hover-y", String(state.y));
        if (progress < 1) state.frame = requestAnimationFrame(update);
        else if (!target.x && !target.y) {
          element.style.removeProperty("--lumen-scrollbar-hover-x");
          element.style.removeProperty("--lumen-scrollbar-hover-y");
          hover.delete(element);
        }
      };
      state.frame = requestAnimationFrame(update);
    }

    function setHovered(element: HTMLElement | null, axes = { x: 0, y: 0 }) {
      if (hovered === element && hoveredAxes.x === axes.x && hoveredAxes.y === axes.y) return;
      if (hovered && hovered !== element) animateHover(hovered, { x: 0, y: 0 });
      hovered = element;
      hoveredAxes = axes;
      if (element) animateHover(element, axes);
    }

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType === "touch" || !CSS.supports("selector(::-webkit-scrollbar)")) return;
      pointer = { x: event.clientX, y: event.clientY };
      let element = event.target instanceof HTMLElement ? event.target : null;
      while (element && element.closest("[data-lumen-scrollbars]") === root) {
        const axes = element.hasAttribute("data-lumen-custom-scrollbar")
          ? { x: 0, y: 0 }
          : thumbAt(element, event.clientX, event.clientY);
        if (axes.x || axes.y) {
          setHovered(element, axes);
          return;
        }
        if (element === root) break;
        element = element.parentElement;
      }
      setHovered(null);
    }

    function onPointerLeave() {
      pointer = null;
      setHovered(null);
    }

    function clear(element: HTMLElement, activity: ScrollActivity) {
      clearTimeout(activity.timer);
      if (activity.frame !== undefined) cancelAnimationFrame(activity.frame);
      element.style.removeProperty("--lumen-scrollbar-opacity");
      active.delete(element);
    }

    function onScroll(event: Event) {
      const element = event.target;
      if (
        !(element instanceof HTMLElement) ||
        element.hasAttribute("data-lumen-custom-scrollbar") ||
        element.closest("[data-lumen-scrollbars]") !== root
      )
        return;
      if (pointer) {
        const axes = thumbAt(element, pointer.x, pointer.y);
        if (axes.x || axes.y) setHovered(element, axes);
        else if (hovered === element) setHovered(null);
      }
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
    root.addEventListener("pointermove", onPointerMove, { capture: true, passive: true });
    root.addEventListener("pointerleave", onPointerLeave);
    return () => {
      root.removeEventListener("pointermove", onPointerMove, true);
      root.removeEventListener("pointerleave", onPointerLeave);
      for (const [element, state] of hover) {
        if (state.frame !== undefined) cancelAnimationFrame(state.frame);
        element.style.removeProperty("--lumen-scrollbar-hover-x");
        element.style.removeProperty("--lumen-scrollbar-hover-y");
      }
      root.removeEventListener("scroll", onScroll, true);
      root.removeAttribute("data-lumen-scrollbars");
      for (const [element, activity] of active) clear(element, activity);
    };
  }, [root]);
}
