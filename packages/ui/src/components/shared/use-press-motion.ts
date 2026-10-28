import { useEffect, useRef, type PointerEvent, type KeyboardEvent } from "react";

/** 只拥有按住外观；值、焦点和原生 click 仍由 Primitive 处理。 */
export function usePressMotion(disabled: boolean, keys: readonly string[] = [" ", "Enter"]) {
  const releaseRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (disabled) releaseRef.current?.();
    return () => releaseRef.current?.();
  }, [disabled]);
  const release = () => releaseRef.current?.();
  const hold = (element: HTMLElement, pointerId?: number) => {
    release();
    if (disabled) return;
    const document = element.ownerDocument;
    const view = document.defaultView;
    element.setAttribute("data-motion-phase", "held");
    const end = (event: globalThis.PointerEvent) => {
      if (event.pointerId === pointerId) release();
    };
    releaseRef.current = () => {
      element.removeAttribute("data-motion-phase");
      document.removeEventListener("pointerup", end);
      document.removeEventListener("pointercancel", end);
      view?.removeEventListener("blur", release);
      releaseRef.current = null;
    };
    document.addEventListener("pointerup", end);
    document.addEventListener("pointercancel", end);
    view?.addEventListener("blur", release);
  };
  return {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      if (event.button === 0) hold(event.currentTarget, event.pointerId);
    },
    onKeyDown(event: KeyboardEvent<HTMLElement>) {
      if (!event.repeat && keys.includes(event.key)) hold(event.currentTarget);
    },
    onKeyUp(event: KeyboardEvent<HTMLElement>) {
      if (keys.includes(event.key)) release();
    },
    onBlur: release,
  };
}
