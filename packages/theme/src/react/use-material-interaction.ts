import { useCallback, useEffect, useRef } from "react";
import type { PointerEventHandler, SyntheticEvent, TouchEventHandler } from "react";

type PendingPosition = { element: HTMLElement; clientX: number; clientY: number };
type AnimationFrame = { id: number; view: Window };

export interface MaterialInteractionProps {
  "data-material-interactive": "" | undefined;
  onPointerEnter: PointerEventHandler<HTMLElement> | undefined;
  onPointerMove: PointerEventHandler<HTMLElement> | undefined;
  onPointerLeave: PointerEventHandler<HTMLElement> | undefined;
  onPointerCancel: PointerEventHandler<HTMLElement> | undefined;
  onTouchStart: TouchEventHandler<HTMLElement> | undefined;
  onTouchMove: TouchEventHandler<HTMLElement> | undefined;
  onTouchEnd: TouchEventHandler<HTMLElement> | undefined;
  onTouchCancel: TouchEventHandler<HTMLElement> | undefined;
}

function canLightSurface(event: SyntheticEvent<HTMLElement>) {
  return !event.currentTarget.matches(':disabled, [aria-disabled="true"], [data-disabled]');
}

export function useMaterialInteraction(interactive: boolean): MaterialInteractionProps {
  const enabledRef = useRef(interactive);
  const elementRef = useRef<HTMLElement | null>(null);
  const pendingRef = useRef<PendingPosition | null>(null);
  const frameRef = useRef<AnimationFrame | null>(null);
  enabledRef.current = interactive;

  const clearHover = useCallback(() => {
    if (frameRef.current) frameRef.current.view.cancelAnimationFrame(frameRef.current.id);
    frameRef.current = null;
    pendingRef.current = null;
    elementRef.current?.removeAttribute("data-material-hover");
  }, []);

  useEffect(
    () => () => {
      clearHover();
      const element = elementRef.current;
      element?.style.removeProperty("--lumen-light-x");
      element?.style.removeProperty("--lumen-light-y");
      elementRef.current = null;
    },
    [interactive, clearHover],
  );

  const updatePosition = (element: HTMLElement, clientX: number, clientY: number) => {
    const view = element.ownerDocument.defaultView;
    if (!view) return;
    elementRef.current = element;
    element.setAttribute("data-material-hover", "");
    if (view.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.style.setProperty("--lumen-light-x", "50%");
      element.style.setProperty("--lumen-light-y", "50%");
      return;
    }

    pendingRef.current = { element, clientX, clientY };
    if (frameRef.current) return;
    const id = view.requestAnimationFrame(() => {
      frameRef.current = null;
      const pending = pendingRef.current;
      pendingRef.current = null;
      if (!enabledRef.current || !pending) return;
      const rect = pending.element.getBoundingClientRect();
      const x = rect.width > 0 ? ((pending.clientX - rect.left) / rect.width) * 100 : 50;
      const y = rect.height > 0 ? ((pending.clientY - rect.top) / rect.height) * 100 : 50;
      pending.element.style.setProperty("--lumen-light-x", `${x}%`);
      pending.element.style.setProperty("--lumen-light-y", `${y}%`);
    });
    frameRef.current = { id, view };
  };

  const updatePointer: PointerEventHandler<HTMLElement> = (event) => {
    if (event.pointerType === "touch") return;
    const view = event.currentTarget.ownerDocument.defaultView;
    if (
      !canLightSurface(event) ||
      !view?.matchMedia("(any-hover: hover) and (any-pointer: fine)").matches
    ) {
      clearHover();
      return;
    }
    updatePosition(event.currentTarget, event.clientX, event.clientY);
  };

  const endPointer: PointerEventHandler<HTMLElement> = (event) => {
    if (event.pointerType !== "touch") clearHover();
  };

  const updateTouch: TouchEventHandler<HTMLElement> = (event) => {
    if (!canLightSurface(event)) {
      clearHover();
      return;
    }
    const touch = event.changedTouches[0];
    if (touch) updatePosition(event.currentTarget, touch.clientX, touch.clientY);
  };

  const endTouch: TouchEventHandler<HTMLElement> = (event) => {
    if (event.targetTouches.length === 0) clearHover();
  };

  return {
    "data-material-interactive": interactive ? "" : undefined,
    onPointerEnter: interactive ? updatePointer : undefined,
    onPointerMove: interactive ? updatePointer : undefined,
    onPointerLeave: interactive ? endPointer : undefined,
    onPointerCancel: interactive ? endPointer : undefined,
    onTouchStart: interactive ? updateTouch : undefined,
    onTouchMove: interactive ? updateTouch : undefined,
    onTouchEnd: interactive ? endTouch : undefined,
    onTouchCancel: interactive ? endTouch : undefined,
  };
}
