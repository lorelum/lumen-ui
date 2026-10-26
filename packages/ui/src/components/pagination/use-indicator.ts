import { useEffect, useLayoutEffect, useRef, type MouseEvent } from "react";

/** 选中表面持续挂载，跨页码区间也从当前绘制位置连续移动。 */
export function usePaginationIndicator(current: number, layoutKey: string, disabled: boolean) {
  const listRef = useRef<HTMLOListElement>(null);
  const indicatorRef = useRef<HTMLLIElement>(null);
  const positioned = useRef(false);
  const suppressClick = useRef(false);
  const suppressionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (suppressionTimer.current !== null) clearTimeout(suppressionTimer.current);
    },
    [],
  );

  useLayoutEffect(() => {
    const list = listRef.current;
    const indicator = indicatorRef.current;
    if (!list || !indicator) return;
    const place = (animate: boolean, target?: HTMLButtonElement) => {
      const selected = target ?? list.querySelector<HTMLButtonElement>('[aria-current="page"]');
      if (!selected) {
        indicator.style.opacity = "0";
        return;
      }
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      indicator.style.transition =
        animate && !reduced
          ? "transform var(--pagination-motion-duration) var(--pagination-motion-easing)"
          : "none";
      indicator.style.width = `${selected.offsetWidth}px`;
      indicator.style.height = `${selected.offsetHeight}px`;
      indicator.style.transform = `translate(${selected.offsetLeft}px, ${selected.offsetTop}px)`;
      indicator.style.opacity = "var(--pagination-indicator-opacity, 1)";
    };
    let session: {
      pointerId: number;
      x: number;
      y: number;
      left: number;
      top: number;
      target: HTMLButtonElement;
      moved: boolean;
    } | null = null;
    const release = () => {
      session = null;
      indicator.removeAttribute("data-pagination-held");
      place(true);
    };
    const press = (target: EventTarget | null) => {
      if (disabled || !(target instanceof Element)) return null;
      const button = target.closest<HTMLButtonElement>("button[data-page]");
      if (
        !button ||
        !list.contains(button) ||
        button.disabled ||
        button.getAttribute("aria-disabled") === "true"
      )
        return null;
      const selected = list.querySelector<HTMLButtonElement>(
        `button[data-page="${button.dataset.page}"][data-page-item]`,
      );
      if (!selected) return null;
      indicator.style.setProperty(
        "--pagination-expand-x",
        String((selected.offsetWidth + 8) / selected.offsetWidth),
      );
      indicator.style.setProperty(
        "--pagination-expand-y",
        String((selected.offsetHeight + 8) / selected.offsetHeight),
      );
      indicator.setAttribute("data-pagination-held", "");
      place(true, selected);
      return selected;
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0 || session) return;
      const target = press(event.target);
      if (!target) return;
      session = {
        pointerId: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        left: target.offsetLeft,
        top: target.offsetTop,
        target,
        moved: false,
      };
      // 与 Tabs 一致：松手时提交目标，避免原生 click 再提交按下时的页码。
      event.preventDefault();
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!session || session.pointerId !== event.pointerId) return;
      const dx = event.clientX - session.x;
      const dy = event.clientY - session.y;
      if (!session.moved && Math.hypot(dx, dy) < 5) return;
      session.moved = true;
      event.preventDefault();
      const buttons = Array.from(
        list.querySelectorAll<HTMLButtonElement>("button[data-page-item]"),
      ).filter((button) => !button.disabled && button.getAttribute("aria-disabled") !== "true");
      if (!buttons.length) return;
      const width = session.target.offsetWidth;
      const height = session.target.offsetHeight;
      const left = Math.max(
        Math.min(...buttons.map((button) => button.offsetLeft)),
        Math.min(Math.max(...buttons.map((button) => button.offsetLeft)), session.left + dx),
      );
      const top = Math.max(
        Math.min(...buttons.map((button) => button.offsetTop)),
        Math.min(Math.max(...buttons.map((button) => button.offsetTop)), session.top + dy),
      );
      session.target = buttons.reduce((nearest, button) => {
        const distance = (item: HTMLButtonElement) =>
          Math.hypot(
            item.offsetLeft + item.offsetWidth / 2 - left - width / 2,
            item.offsetTop + item.offsetHeight / 2 - top - height / 2,
          );
        return distance(button) < distance(nearest) ? button : nearest;
      });
      indicator.style.transition = "none";
      indicator.style.transform = `translate(${left}px, ${top}px)`;
    };
    const onPointerEnd = (event: PointerEvent) => {
      if (!session || event.pointerId !== session.pointerId) return;
      const target = session.target;
      release();
      suppressClick.current = true;
      if (suppressionTimer.current !== null) clearTimeout(suppressionTimer.current);
      suppressionTimer.current = setTimeout(() => {
        suppressClick.current = false;
      }, 0);
      if (event.type === "pointercancel" || target.disabled) return;
      target.focus({ preventScroll: true });
      target.click();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (!event.repeat && (event.key === " " || event.key === "Enter")) press(event.target);
    };
    const onKeyUp = (event: KeyboardEvent) => {
      if (event.key === " " || event.key === "Enter") release();
    };
    const onFocusOut = (event: FocusEvent) => {
      if (!(event.relatedTarget instanceof Node) || !list.contains(event.relatedTarget)) release();
    };
    const document = list.ownerDocument;
    const view = document.defaultView;
    list.addEventListener("pointerdown", onPointerDown);
    list.addEventListener("keydown", onKeyDown);
    list.addEventListener("keyup", onKeyUp);
    list.addEventListener("focusout", onFocusOut);
    document.addEventListener("pointermove", onPointerMove, { passive: false });
    document.addEventListener("pointerup", onPointerEnd);
    document.addEventListener("pointercancel", onPointerEnd);
    view?.addEventListener("blur", release);
    place(positioned.current);
    positioned.current = true;
    let width = list.offsetWidth;
    let height = list.offsetHeight;
    const observer = new ResizeObserver(() => {
      if (width === list.offsetWidth && height === list.offsetHeight) return;
      width = list.offsetWidth;
      height = list.offsetHeight;
      place(false);
    });
    observer.observe(list);
    return () => {
      observer.disconnect();
      indicator.removeAttribute("data-pagination-held");
      list.removeEventListener("pointerdown", onPointerDown);
      list.removeEventListener("keydown", onKeyDown);
      list.removeEventListener("keyup", onKeyUp);
      list.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerup", onPointerEnd);
      document.removeEventListener("pointercancel", onPointerEnd);
      view?.removeEventListener("blur", release);
    };
  }, [current, layoutKey, disabled]);

  return {
    listRef,
    indicatorRef,
    onClickCapture(event: MouseEvent<HTMLOListElement>) {
      if (!event.nativeEvent.isTrusted || !suppressClick.current) return;
      event.preventDefault();
      event.stopPropagation();
      suppressClick.current = false;
    },
  };
}
