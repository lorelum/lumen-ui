import { useEffect } from "react";

type ScrollActivity = {
  timer: ReturnType<typeof setTimeout>;
  frame?: number;
  fading: boolean;
};

function milliseconds(value: string) {
  const number = Number.parseFloat(value);
  return Number.isFinite(number)
    ? Math.max(0, value.trim().endsWith("ms") ? number : number * 1000)
    : 0;
}

type ThumbHover = { x: number; y: number; frame?: number };

/** Fast check that skips ordinary text/card nodes before any layout measurement. */
function mayHaveNativeScrollbar(element: HTMLElement) {
  const gapX = element.offsetWidth - element.clientWidth;
  const gapY = element.offsetHeight - element.clientHeight;
  if (gapX < 6 && gapY < 6) return false;
  return element.scrollWidth > element.clientWidth || element.scrollHeight > element.clientHeight;
}

/** Match the fixed custom track and its explicit 24px minimum thumb. */
function thumbAt(element: HTMLElement, clientX: number, clientY: number) {
  if (!mayHaveNativeScrollbar(element)) return { x: 0, y: 0 };
  const rect = element.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return { x: 0, y: 0 };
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
  const thumbHeight =
    element.scrollHeight > element.clientHeight
      ? Math.min(
          element.clientHeight,
          Math.max(24, element.clientHeight ** 2 / element.scrollHeight),
        )
      : 0;
  const thumbWidth =
    element.scrollWidth > element.clientWidth
      ? Math.min(element.clientWidth, Math.max(24, element.clientWidth ** 2 / element.scrollWidth))
      : 0;
  const maxScrollTop = Math.max(1, element.scrollHeight - element.clientHeight);
  const maxScrollLeft = Math.max(1, element.scrollWidth - element.clientWidth);
  const thumbTop =
    element.clientTop + ((element.clientHeight - thumbHeight) * element.scrollTop) / maxScrollTop;
  const scrollLeft = rtl
    ? element.scrollWidth - element.clientWidth + element.scrollLeft
    : element.scrollLeft;
  const thumbLeft =
    element.clientLeft + ((element.clientWidth - thumbWidth) * scrollLeft) / maxScrollLeft;
  return {
    x:
      height > 0 &&
      thumbWidth > 0 &&
      y >= top &&
      y < top + height &&
      x >= thumbLeft &&
      x <= thumbLeft + thumbWidth
        ? 1
        : 0,
    y:
      width > 0 &&
      thumbHeight > 0 &&
      x >= left &&
      x < left + width &&
      y >= thumbTop &&
      y <= thumbTop + thumbHeight
        ? 1
        : 0,
  };
}

/** Walk up to the owning [data-lumen-scrollbars] root without running selector matching on every ancestor. */
function ownsScrollbarScope(element: HTMLElement, root: HTMLElement) {
  let current: HTMLElement | null = element;
  while (current) {
    if (current.hasAttribute("data-lumen-scrollbars")) return current === root;
    current = current.parentElement;
  }
  return false;
}

/** Observe native scrolling without intercepting input or owning scroll position. */
export function useScrollbarActivity(root: HTMLElement | null) {
  useEffect(() => {
    if (!root) return;
    const scopeRoot = root;
    const active = new Map<HTMLElement, ScrollActivity>();
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const supportsWebkitScrollbar = CSS.supports("selector(::-webkit-scrollbar)");
    root.setAttribute("data-lumen-scrollbars", "");

    // Read theme timing tokens once from root instead of calling getComputedStyle on every scroll/move tick.
    const rootStyles = getComputedStyle(root);
    const hideDelay = milliseconds(rootStyles.getPropertyValue("--scrollbar-hide-delay")) || 1000;
    const fadeDuration =
      milliseconds(rootStyles.getPropertyValue("--scrollbar-fade-duration")) || 180;
    const hoverDuration =
      milliseconds(rootStyles.getPropertyValue("--scrollbar-hover-duration")) || 180;

    const hover = new Map<HTMLElement, ThumbHover>();
    let hovered: HTMLElement | null = null;
    let hoveredAxes = { x: 0, y: 0 };
    let pointer: { x: number; y: number; target: HTMLElement | null } | null = null;
    let pointerFrame: number | undefined;

    function animateHover(element: HTMLElement, target: { x: number; y: number }) {
      const state = hover.get(element) ?? { x: 0, y: 0 };
      if (state.frame !== undefined) cancelAnimationFrame(state.frame);
      hover.set(element, state);
      const from = { x: state.x, y: state.y };
      const duration = reducedMotion.matches ? 0 : hoverDuration;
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

    function inspectPointer() {
      pointerFrame = undefined;
      if (!pointer || !pointer.target) return;
      let element: HTMLElement | null = pointer.target;
      while (element) {
        if (element !== root && element.hasAttribute("data-lumen-scrollbars")) {
          setHovered(null);
          return;
        }
        if (!element.hasAttribute("data-lumen-custom-scrollbar")) {
          const axes = thumbAt(element, pointer.x, pointer.y);
          if (axes.x || axes.y) {
            setHovered(element, axes);
            return;
          }
        }
        if (element === root) break;
        element = element.parentElement;
      }
      setHovered(null);
    }

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType === "touch" || !supportsWebkitScrollbar || event.buttons !== 0) return;
      pointer = {
        x: event.clientX,
        y: event.clientY,
        target: event.target instanceof HTMLElement ? event.target : null,
      };
      if (pointerFrame === undefined) {
        pointerFrame = requestAnimationFrame(inspectPointer);
      }
    }

    function onPointerLeave() {
      pointer = null;
      if (pointerFrame !== undefined) {
        cancelAnimationFrame(pointerFrame);
        pointerFrame = undefined;
      }
      setHovered(null);
    }

    function clear(element: HTMLElement, activity: ScrollActivity) {
      clearTimeout(activity.timer);
      if (activity.frame !== undefined) cancelAnimationFrame(activity.frame);
      element.style.removeProperty("--lumen-scrollbar-opacity");
      active.delete(element);
    }

    function scheduleFade(element: HTMLElement, activity: ScrollActivity) {
      const duration = reducedMotion.matches ? 0 : fadeDuration;
      activity.timer = setTimeout(() => {
        if (!duration) {
          clear(element, activity);
          return;
        }
        activity.fading = true;
        const start = performance.now();
        const fade = (now: number) => {
          const opacity = Math.max(0, 1 - (now - start) / duration);
          element.style.setProperty("--lumen-scrollbar-opacity", String(opacity));
          if (opacity > 0) activity.frame = requestAnimationFrame(fade);
          else clear(element, activity);
        };
        activity.frame = requestAnimationFrame(fade);
      }, hideDelay);
    }

    function onScroll(event: Event) {
      const element = event.target;
      if (
        !(element instanceof HTMLElement) ||
        element.hasAttribute("data-lumen-custom-scrollbar") ||
        !ownsScrollbarScope(element, scopeRoot)
      )
        return;

      const previous = active.get(element);
      if (previous && !previous.fading) {
        // Already visible at opacity 1: simply re-arm hide timer with zero DOM/style writes.
        clearTimeout(previous.timer);
        scheduleFade(element, previous);
        return;
      }
      if (previous) {
        clearTimeout(previous.timer);
        if (previous.frame !== undefined) cancelAnimationFrame(previous.frame);
        previous.frame = undefined;
        previous.fading = false;
        element.style.setProperty("--lumen-scrollbar-opacity", "1");
        scheduleFade(element, previous);
        return;
      }

      element.style.setProperty("--lumen-scrollbar-opacity", "1");
      const activity: ScrollActivity = {
        timer: undefined as unknown as ReturnType<typeof setTimeout>,
        fading: false,
      };
      scheduleFade(element, activity);
      active.set(element, activity);
    }

    root.addEventListener("scroll", onScroll, { capture: true, passive: true });
    root.addEventListener("pointermove", onPointerMove, { capture: true, passive: true });
    root.addEventListener("pointerleave", onPointerLeave);
    return () => {
      root.removeEventListener("pointermove", onPointerMove, true);
      root.removeEventListener("pointerleave", onPointerLeave);
      if (pointerFrame !== undefined) cancelAnimationFrame(pointerFrame);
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
