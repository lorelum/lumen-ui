"use client";

import { useSurfaceMaterial } from "./use-surface-material";

import * as React from "react";
import type { Combobox } from "@base-ui/react/combobox";
import { useDirection } from "@base-ui/react/direction-provider";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { useLumenTheme, type MaterialInput } from "../../themes";
import { floatingMaterial, floatingSurfaceOptions } from "./floating-material";

export type FloatingPositionProps = Pick<
  Combobox.Positioner.Props,
  "side" | "sideOffset" | "align" | "alignOffset"
>;

type PortalProps = Combobox.Portal.Props;
type PositionerProps = FloatingPositionProps &
  Pick<Combobox.Positioner.Props, "positionMethod" | "children"> & { className?: string };
type PopupProps<State> = Omit<React.ComponentPropsWithRef<"div">, "className" | "style"> & {
  className?: string | ((state: State) => string | undefined);
  style?: React.CSSProperties | ((state: State) => React.CSSProperties | undefined);
};

// zoom 的 scale3d 与方向位移都在 transform 关键帧内，避免独立 scale 瞬时切换。
const floatingAnimation =
  "max-h-(--available-height) max-w-(--available-width) origin-(--transform-origin) duration-150 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 data-closed:fill-mode-forwards motion-reduce:animate-none";
const directionalAnimation = {
  select:
    "data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
  menu: "data-[side=bottom]:slide-in-from-top-1 data-[side=inline-end]:slide-in-from-left-1 data-[side=inline-start]:slide-in-from-right-1 data-[side=left]:slide-in-from-right-1 data-[side=right]:slide-in-from-left-1 data-[side=top]:slide-in-from-bottom-1",
};
const surfaceTransition =
  "origin-(--transform-origin) outline-none transition-[opacity,scale] duration-150 data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 data-instant:transition-none motion-reduce:transition-none";
const contentAppearance = {
  popup: {
    className:
      "flex w-72 data-[width=content]:w-max max-w-(--available-width) flex-col gap-3 rounded-xl p-4 text-sm ease-out",
    animation: surfaceTransition,
    positionMethod: "fixed",
    positionerClassName: "isolate z-50",
    surfaceOptions: floatingSurfaceOptions,
  },
  tooltip: {
    className:
      "w-max max-w-[min(18rem,var(--available-width))] rounded-lg px-3 py-2 text-xs leading-relaxed text-pretty break-words",
    animation: surfaceTransition,
    positionMethod: "fixed",
    positionerClassName:
      "isolate z-50 transition-[top,left,right,bottom,transform] duration-250 ease-out data-instant:transition-none motion-reduce:transition-none",
    surfaceOptions: floatingSurfaceOptions,
  },
  hovercard: {
    className:
      "relative isolate flex w-72 flex-col gap-3 rounded-xl p-4 text-sm outline-none data-instant:animate-none",
    animation: cn(floatingAnimation, directionalAnimation.menu),
    positionMethod: "fixed",
    positionerClassName: "isolate z-50",
    surfaceOptions: floatingSurfaceOptions,
  },
  select: {
    className:
      "relative isolate z-50 flex flex-col w-max min-w-[min(var(--available-width),max(9rem,var(--anchor-width)))] overflow-hidden rounded-lg ease-out",
    animation: cn(floatingAnimation, directionalAnimation.select),
    positionMethod: "fixed",
    positionerClassName: "isolate z-50",
    surfaceOptions: { shadow: "lg", interactive: false },
  },
  dropdown: {
    className:
      "w-max min-w-[min(14rem,var(--available-width))] overflow-x-hidden overflow-y-auto rounded-xl p-1.5 outline-none data-closed:overflow-hidden data-instant:animate-none",
    animation: cn(floatingAnimation, directionalAnimation.menu),
    positionMethod: "absolute",
    positionerClassName: "isolate z-50 outline-none",
    surfaceOptions: { shadow: "lg", interactive: false },
  },
  combobox: {
    className:
      "relative isolate flex min-w-[min(var(--available-width),max(12rem,var(--anchor-width)))] flex-col overflow-hidden rounded-xl p-1",
    animation: cn(floatingAnimation, directionalAnimation.menu),
    positionMethod: "fixed",
    positionerClassName: "isolate z-50",
    surfaceOptions: floatingSurfaceOptions,
  },
} as const;

/** 将公开的逻辑方向交给同一套 RTL 规则，实际碰撞方向仍由 Positioner 决定。 */
export function useFloatingSide(side: FloatingPositionProps["side"]) {
  const direction = useDirection();
  if (side === "inline-start") return direction === "rtl" ? "right" : "left";
  if (side === "inline-end") return direction === "rtl" ? "left" : "right";
  return side;
}

function classes<State>(base: string, value: PopupProps<State>["className"]) {
  return typeof value === "function" ? (state: State) => cn(base, value(state)) : cn(base, value);
}

export function FloatingPortal({
  portal,
  children,
}: {
  portal: React.ReactElement<PortalProps>;
  children?: React.ReactNode;
}) {
  const { portalContainer } = useLumenTheme();
  return React.cloneElement(portal, {
    container: portal.props.container ?? portalContainer ?? undefined,
    className: classes("contents", portal.props.className),
    ...(children === undefined ? {} : { children }),
  });
}

export function FloatingContent<State>({
  portal,
  positioner,
  popup,
  material = floatingMaterial,
  appearance = "dropdown",
}: {
  portal: React.ReactElement<PortalProps>;
  positioner: React.ReactElement<PositionerProps>;
  popup: React.ReactElement<PopupProps<State>>;
  material?: MaterialInput;
  appearance?: keyof typeof contentAppearance;
}) {
  const preset = contentAppearance[appearance];
  const { className, style, ...popupProps } = popup.props;
  const {
    className: surfaceClassName,
    style: surfaceStyle,
    ...surfaceProps
  } = useSurfaceMaterial(material, preset.surfaceOptions);

  return (
    <FloatingPortal portal={portal}>
      {React.cloneElement(
        positioner,
        {
          positionMethod: preset.positionMethod,
          className: cn(preset.positionerClassName, positioner.props.className),
        },
        React.cloneElement(popup, {
          ...mergeProps<"div">(surfaceProps, popupProps),
          className: classes(cn(surfaceClassName, preset.animation, preset.className), className),
          style:
            typeof style === "function"
              ? (state) => ({ ...surfaceStyle, ...style(state) })
              : { ...surfaceStyle, ...style },
        }),
      )}
    </FloatingPortal>
  );
}
