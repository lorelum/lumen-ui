import { useEffect, useRef, type PointerEvent, type MouseEvent } from "react";

/** 拖动只写临时坐标；松手经原有 click 提交一次，保持 Base UI 表单与取消语义。 */
export function useSwitchDrag(disabled: boolean) {
  const cleanupRef = useRef<(() => void) | null>(null);
  const suppressClick = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (disabled) cleanupRef.current?.();
    return () => {
      cleanupRef.current?.();
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, [disabled]);
  return {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      if (disabled || event.button !== 0) return;
      cleanupRef.current?.();
      const root = event.currentTarget;
      const thumb = root.querySelector<HTMLElement>('[data-slot="switch-thumb"]');
      const view = root.ownerDocument.defaultView;
      if (!thumb || !view) return;
      const document = root.ownerDocument;
      const pointerId = event.pointerId;
      const startX = event.clientX;
      const direction = view.getComputedStyle(root).direction === "rtl" ? -1 : 1;
      const travel = Number.parseFloat(
        view.getComputedStyle(root).getPropertyValue("--switch-travel"),
      );
      if (!travel) return;
      const drawn = Number.parseFloat(view.getComputedStyle(thumb).translate) || 0;
      let position = Math.max(0, Math.min(travel, drawn * direction));
      let moved = false;
      const move = (next: globalThis.PointerEvent) => {
        if (next.pointerId !== pointerId) return;
        const dx = next.clientX - startX;
        if (!moved && Math.abs(dx) < 3) return;
        moved = true;
        next.preventDefault();
        position = Math.max(0, Math.min(travel, drawn * direction + dx * direction));
        root.setAttribute("data-motion-phase", "dragging");
        thumb.style.setProperty("--switch-drag-position", `${position * direction}px`);
      };
      const cleanup = () => {
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerup", end);
        document.removeEventListener("pointercancel", end);
        view.removeEventListener("blur", cleanup);
        root.removeAttribute("data-motion-phase");
        thumb.style.removeProperty("--switch-drag-position");
        cleanupRef.current = null;
      };
      const end = (next: globalThis.PointerEvent) => {
        if (next.pointerId !== pointerId) return;
        cleanup();
        if (!moved) return;
        suppressClick.current = true;
        if (timerRef.current !== null) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
          suppressClick.current = false;
        }, 0);
        if (next.type === "pointercancel") return;
        root.focus({ preventScroll: true });
        if (position >= travel / 2 !== (root.getAttribute("aria-checked") === "true")) root.click();
      };
      cleanupRef.current = cleanup;
      document.addEventListener("pointermove", move, { passive: false });
      document.addEventListener("pointerup", end);
      document.addEventListener("pointercancel", end);
      view.addEventListener("blur", cleanup);
    },
    onClickCapture(event: MouseEvent<HTMLElement>) {
      if (!event.nativeEvent.isTrusted || !suppressClick.current) return;
      suppressClick.current = false;
      event.preventDefault();
      event.stopPropagation();
    },
  };
}
