"use client";

import * as React from "react";
import type { Combobox } from "@base-ui/react/combobox";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { useLumenTheme, useMaterial, type MaterialInput } from "../../themes";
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
  contentClassName,
}: {
  portal: React.ReactElement<PortalProps>;
  positioner: React.ReactElement<PositionerProps>;
  popup: React.ReactElement<PopupProps<State>>;
  material?: MaterialInput;
  contentClassName: string;
}) {
  const { className, style, ...popupProps } = popup.props;
  const {
    className: surfaceClassName,
    style: surfaceStyle,
    ...surfaceProps
  } = useMaterial(material, floatingSurfaceOptions);
  const { side = "bottom", sideOffset = 6, align = "start", alignOffset = 0 } = positioner.props;

  return (
    <FloatingPortal portal={portal}>
      {React.cloneElement(
        positioner,
        {
          positionMethod: "fixed",
          side,
          sideOffset,
          align,
          alignOffset,
          className: cn("isolate z-50 outline-none", positioner.props.className),
        },
        React.cloneElement(popup, {
          ...mergeProps<"div">(surfaceProps, popupProps),
          className: classes(
            cn(
              surfaceClassName,
              "relative isolate max-h-(--available-height) max-w-(--available-width) origin-(--transform-origin) rounded-xl outline-none transition-opacity duration-150 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 data-instant:transition-none motion-reduce:transition-none",
              contentClassName,
            ),
            className,
          ),
          style:
            typeof style === "function"
              ? (state) => ({ ...surfaceStyle, ...style(state) })
              : { ...surfaceStyle, ...style },
        }),
      )}
    </FloatingPortal>
  );
}
