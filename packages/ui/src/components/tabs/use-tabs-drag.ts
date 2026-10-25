import * as React from "react";
import type { TabsRoot } from "@base-ui/react/tabs";
import { type TabsIndicatorGeometry, type TabsMotionController } from "./motion";

type Axis = "x" | "y";

interface TabGeometry extends TabsIndicatorGeometry {
  center: number;
  element: HTMLButtonElement;
}

interface DragSession {
  pointerId: number;
  startCoordinate: number;
  startLocalCoordinate: number;
  startIndicatorCenter: number;
  axis: Axis;
  didMove: boolean;
  target: TabGeometry | null;
  document: Document;
  cleanup: () => void;
}

function isDisabledTab(tab: HTMLButtonElement) {
  return tab.disabled || tab.getAttribute("aria-disabled") === "true";
}

function readTabGeometries(list: HTMLDivElement, axis: Axis) {
  const content = list.querySelector<HTMLElement>('[data-slot="tabs-content"]') ?? list;
  const listRect = content.getBoundingClientRect();
  return Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]'))
    .filter((tab) => !isDisabledTab(tab))
    .map((element): TabGeometry => {
      const rect = element.getBoundingClientRect();
      const left = rect.left - listRect.left - content.clientLeft;
      const top = rect.top - listRect.top - content.clientTop;
      return {
        element,
        left,
        top,
        width: rect.width,
        height: rect.height,
        center: axis === "x" ? left + rect.width / 2 : top + rect.height / 2,
      };
    })
    .sort((a, b) => a.center - b.center);
}

function getLocalCoordinate(event: PointerEvent, list: HTMLDivElement, axis: Axis) {
  const content = list.querySelector<HTMLElement>('[data-slot="tabs-content"]') ?? list;
  const rect = content.getBoundingClientRect();
  return axis === "x"
    ? event.clientX - rect.left - content.clientLeft
    : event.clientY - rect.top - content.clientTop;
}

function interpolateGeometry(tabs: TabGeometry[], center: number): TabsIndicatorGeometry | null {
  if (tabs.length === 0) return null;
  if (center <= tabs[0].center) return tabs[0];
  const last = tabs[tabs.length - 1];
  if (center >= last.center) return last;

  for (let index = 0; index < tabs.length - 1; index += 1) {
    const start = tabs[index];
    const end = tabs[index + 1];
    if (center > end.center) continue;
    const progress = (center - start.center) / (end.center - start.center);
    return {
      left: start.left + (end.left - start.left) * progress,
      top: start.top + (end.top - start.top) * progress,
      width: start.width + (end.width - start.width) * progress,
      height: start.height + (end.height - start.height) * progress,
    };
  }
  return last;
}

function nearestTab(tabs: TabGeometry[], center: number) {
  let nearest: TabGeometry | null = null;
  let nearestDistance = Number.POSITIVE_INFINITY;
  for (const tab of tabs) {
    const distance = Math.abs(tab.center - center);
    if (distance < nearestDistance) {
      nearest = tab;
      nearestDistance = distance;
    }
  }
  return nearest;
}

export function useTabsDrag(motion: TabsMotionController, orientation: TabsRoot.Orientation) {
  const listRef = React.useRef<HTMLDivElement | null>(null);
  const sessionRef = React.useRef<DragSession | null>(null);
  const suppressionTimerRef = React.useRef<number | null>(null);

  const cleanupSession = React.useCallback(() => {
    sessionRef.current?.cleanup();
    sessionRef.current = null;
  }, []);

  const endSession = React.useCallback(
    (event: PointerEvent, canceled: boolean) => {
      const session = sessionRef.current;
      if (!session || session.pointerId !== event.pointerId) return;
      cleanupSession();

      if (canceled || !session.target || isDisabledTab(session.target.element)) {
        motion.cancelDrag();
        return;
      }

      const target = session.target;
      target.element.focus({ preventScroll: true });
      target.element.click();
      motion.releaseDrag();

      motion.suppressTrustedClickRef.current = true;
      const view = session.document.defaultView;
      if (suppressionTimerRef.current !== null && view) {
        view.clearTimeout(suppressionTimerRef.current);
      }
      suppressionTimerRef.current =
        view?.setTimeout(() => {
          motion.suppressTrustedClickRef.current = false;
          suppressionTimerRef.current = null;
        }, 0) ?? null;
    },
    [cleanupSession, motion],
  );

  const onPointerDown = React.useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (event.button !== 0 || sessionRef.current) return;
      const list = listRef.current;
      const indicator = motion.indicatorRef.current;
      const target = event.target;
      const ElementConstructor = list?.ownerDocument.defaultView?.Element;
      if (!list || !indicator || !ElementConstructor || !(target instanceof ElementConstructor))
        return;

      const pressedTab = target.closest<HTMLButtonElement>('[role="tab"]');
      if (!pressedTab || !list.contains(pressedTab) || isDisabledTab(pressedTab)) return;

      // 溢出列表中的触摸拖动交给原生滚动，点击仍由 Base UI 选择。
      if (list.dataset.overflowing === "true" && event.pointerType === "touch") return;
      list.dataset.tabsPointer = "";
      const document = list.ownerDocument;
      const axis: Axis = orientation === "vertical" ? "y" : "x";
      const tabs = readTabGeometries(list, axis);
      if (tabs.length < 2) return;
      const pressedGeometry = tabs.find((tab) => tab.element === pressedTab);
      if (!pressedGeometry) return;

      const coordinate = axis === "x" ? event.nativeEvent.clientX : event.nativeEvent.clientY;
      const localCoordinate = getLocalCoordinate(event.nativeEvent, list, axis);
      motion.beginDrag(pressedGeometry);
      const startIndicatorCenter =
        axis === "x"
          ? pressedGeometry.left + pressedGeometry.width / 2
          : pressedGeometry.top + pressedGeometry.height / 2;
      const session: DragSession = {
        pointerId: event.pointerId,
        startCoordinate: coordinate,
        startLocalCoordinate: localCoordinate,
        startIndicatorCenter,
        axis,
        didMove: false,
        target: pressedGeometry,
        document,
        cleanup: () => {},
      };

      const onMove = (pointerEvent: PointerEvent) => {
        if (pointerEvent.pointerId !== session.pointerId) return;
        const current = listRef.current;
        if (!current) return;
        const distance = Math.abs(
          (session.axis === "x" ? pointerEvent.clientX : pointerEvent.clientY) -
            session.startCoordinate,
        );
        if (!session.didMove && distance < 5) return;

        session.didMove = true;
        pointerEvent.preventDefault();

        const currentTabs = readTabGeometries(current, session.axis);
        const pointerCoordinate = getLocalCoordinate(pointerEvent, current, session.axis);
        const center =
          session.startIndicatorCenter + (pointerCoordinate - session.startLocalCoordinate);
        const geometry = interpolateGeometry(currentTabs, center);
        session.target = nearestTab(currentTabs, center);
        if (geometry) {
          motion.moveDrag(geometry);
        }
      };
      const onUp = (pointerEvent: PointerEvent) => endSession(pointerEvent, false);
      const onCancel = (pointerEvent: PointerEvent) => endSession(pointerEvent, true);
      session.cleanup = () => {
        document.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerup", onUp);
        document.removeEventListener("pointercancel", onCancel);
      };
      sessionRef.current = session;
      event.preventDefault();
      document.addEventListener("pointermove", onMove, { passive: false });
      document.addEventListener("pointerup", onUp);
      document.addEventListener("pointercancel", onCancel);
    },
    [endSession, motion, orientation],
  );

  const onClickCapture = React.useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (event.nativeEvent.isTrusted && motion.suppressTrustedClickRef.current) {
        event.preventDefault();
        event.stopPropagation();
        motion.suppressTrustedClickRef.current = false;
        const view = event.currentTarget.ownerDocument.defaultView;
        if (suppressionTimerRef.current !== null && view) {
          view.clearTimeout(suppressionTimerRef.current);
        }
        suppressionTimerRef.current = null;
        return;
      }
    },
    [motion],
  );

  React.useEffect(
    () => () => {
      cleanupSession();
      const view = listRef.current?.ownerDocument.defaultView;
      if (suppressionTimerRef.current !== null && view) {
        view.clearTimeout(suppressionTimerRef.current);
      }
    },
    [cleanupSession],
  );

  return {
    ref: listRef,
    onPointerDown,
    onClickCapture,
    onKeyDownCapture: () => {
      listRef.current?.removeAttribute("data-tabs-pointer");
    },
    onBlurCapture: (event: React.FocusEvent<HTMLDivElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget)) {
        event.currentTarget.removeAttribute("data-tabs-pointer");
      }
    },
  };
}
