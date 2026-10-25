import * as React from "react";
import type { TabsRoot } from "@base-ui/react/tabs";

type TabsMotionPhase = "held" | "dragging" | "idle";

export interface TabsIndicatorGeometry {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface TabsMotionController {
  orientation: TabsRoot.Orientation;
  indicatorRef: React.RefObject<HTMLSpanElement | null>;
  viewportRef: React.RefObject<HTMLDivElement | null>;
  contentRef: React.RefObject<HTMLDivElement | null>;
  suppressTrustedClickRef: { current: boolean };
  beginDrag(target: TabsIndicatorGeometry): void;
  moveDrag(geometry: TabsIndicatorGeometry): void;
  releaseDrag(): void;
  cancelDrag(): void;
}

export const TabsMotionContext = React.createContext<TabsMotionController | null>(null);

export function createTabsMotionController(
  orientation: TabsRoot.Orientation,
): TabsMotionController {
  const indicatorRef = React.createRef<HTMLSpanElement>();
  const viewportRef = React.createRef<HTMLDivElement>();
  const contentRef = React.createRef<HTMLDivElement>();

  function setPhase(phase: TabsMotionPhase) {
    if (phase === "idle") indicatorRef.current?.removeAttribute("data-tabs-motion-phase");
    else indicatorRef.current?.setAttribute("data-tabs-motion-phase", phase);
  }

  function setGeometry(geometry: TabsIndicatorGeometry) {
    const indicator = indicatorRef.current;
    const list = indicator?.parentElement;
    const view = list?.ownerDocument.defaultView;
    if (!indicator || !list || !view) return;
    const padding = view.getComputedStyle(list);
    const left = Math.min(Number.parseFloat(padding.paddingLeft) || 0, Math.max(0, geometry.left));
    const right = Math.min(
      Number.parseFloat(padding.paddingRight) || 0,
      Math.max(0, list.scrollWidth - geometry.left - geometry.width),
    );
    const top = Math.min(Number.parseFloat(padding.paddingTop) || 0, Math.max(0, geometry.top));
    const bottom = Math.min(
      Number.parseFloat(padding.paddingBottom) || 0,
      Math.max(0, list.scrollHeight - geometry.top - geometry.height),
    );
    const horizontal =
      list.closest('[data-slot="tabs-list"]')?.getAttribute("data-orientation") !== "vertical";
    const line = indicator.dataset.indicatorShape === "line";
    const width = geometry.width;
    const height = geometry.height;
    const insetWidth = width + left + right;
    const insetHeight = horizontal ? list.clientHeight : height + top + bottom;
    const offset = indicator.hasAttribute("data-allow-overflow")
      ? Number.parseFloat(padding.getPropertyValue("--tabs-overflow-offset")) || 6
      : 0;
    const scaleX = line
      ? horizontal && width > 0
        ? (width + offset * 2) / width
        : 1
      : width > 0
        ? (insetWidth + offset * 2) / width
        : 1;
    const scaleY = line
      ? !horizontal && height > 0
        ? (height + offset * 2) / height
        : 1
      : height > 0
        ? (insetHeight + offset * 2) / height
        : 1;
    indicator.style.setProperty("--tabs-motion-left", `${geometry.left}px`);
    indicator.style.setProperty("--tabs-motion-top", `${geometry.top}px`);
    indicator.style.setProperty("--tabs-motion-width", `${geometry.width}px`);
    indicator.style.setProperty("--tabs-motion-height", `${geometry.height}px`);
    indicator.style.setProperty("--tabs-expand-x", String(scaleX));
    indicator.style.setProperty("--tabs-expand-y", String(scaleY));
  }

  function release() {
    // 松手即恢复材质与尺寸，同时吸附到 Base UI 的实际选中项；没有延时阶段。
    setPhase("idle");
    for (const axis of ["left", "top", "width", "height"]) {
      indicatorRef.current?.style.removeProperty(`--tabs-motion-${axis}`);
    }
  }

  return {
    orientation,
    indicatorRef,
    viewportRef,
    contentRef,
    suppressTrustedClickRef: { current: false },
    beginDrag(target) {
      setPhase("held");
      setGeometry(target);
    },
    moveDrag(geometry) {
      setPhase("dragging");
      setGeometry(geometry);
    },
    releaseDrag: release,
    cancelDrag: release,
  };
}
