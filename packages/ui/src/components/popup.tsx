"use client";

import { Popover as PopupPrimitive } from "@base-ui/react/popover";
import { cn } from "cn";
import { FloatingContent, useFloatingSide } from "./shared/floating-content";
import type { MaterialInput } from "../themes";
import { PopupSurface, popupArrowClassName } from "./shared/popup-surface";

export type PopupProps<Payload = unknown> = PopupPrimitive.Root.Props<Payload>;
export type PopupTriggerProps<Payload = unknown> = PopupPrimitive.Trigger.Props<Payload>;
export type PopupCloseProps = PopupPrimitive.Close.Props;
export type PopupTitleProps = PopupPrimitive.Title.Props;
export type PopupDescriptionProps = PopupPrimitive.Description.Props;
export type PopupContentProps = PopupPrimitive.Popup.Props & {
  material?: MaterialInput;
  width?: "default" | "content";
  showArrow?: boolean;
  portalContainer?: PopupPrimitive.Portal.Props["container"];
} & Pick<
    PopupPrimitive.Positioner.Props,
    "side" | "align" | "sideOffset" | "alignOffset" | "collisionBoundary" | "collisionPadding"
  >;

function PopupRoot<Payload>(props: PopupProps<Payload>) {
  return <PopupPrimitive.Root {...props} />;
}

function PopupTrigger<Payload>(props: PopupTriggerProps<Payload>) {
  return <PopupPrimitive.Trigger data-slot="popup-trigger" data-lumen-action="" {...props} />;
}

function PopupContent({
  showArrow = false,
  width = "default",
  children,
  side = "bottom",
  align = "center",
  sideOffset = 8,
  alignOffset = 0,
  collisionBoundary,
  collisionPadding = 8,
  portalContainer,
  material,
  ...props
}: PopupContentProps) {
  const physicalSide = useFloatingSide(side);
  return (
    <FloatingContent<PopupPrimitive.Popup.State>
      appearance="popup"
      material={material}
      portal={<PopupPrimitive.Portal container={portalContainer} />}
      positioner={
        <PopupPrimitive.Positioner
          side={physicalSide}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
          collisionBoundary={collisionBoundary}
          collisionPadding={collisionPadding}
        />
      }
      popup={
        <PopupPrimitive.Popup
          {...props}
          data-slot="popup-content"
          data-width={width}
          data-material-shape={showArrow ? "host" : undefined}
        >
          {showArrow && <PopupSurface />}
          {children}
          {showArrow && (
            <PopupPrimitive.Arrow
              data-slot="popup-arrow"
              data-popup-arrow=""
              className={popupArrowClassName}
            />
          )}
        </PopupPrimitive.Popup>
      }
    />
  );
}

function PopupTitle({ className, ...props }: PopupTitleProps) {
  const classes = "text-sm leading-snug font-medium";
  return (
    <PopupPrimitive.Title
      data-slot="popup-title"
      className={
        typeof className === "function"
          ? (state) => cn(classes, className(state))
          : cn(classes, className)
      }
      {...props}
    />
  );
}

function PopupDescription({ className, ...props }: PopupDescriptionProps) {
  const classes = "text-sm leading-relaxed opacity-65";
  return (
    <PopupPrimitive.Description
      data-slot="popup-description"
      className={
        typeof className === "function"
          ? (state) => cn(classes, className(state))
          : cn(classes, className)
      }
      {...props}
    />
  );
}

function PopupClose(props: PopupCloseProps) {
  return <PopupPrimitive.Close data-slot="popup-close" data-lumen-action="" {...props} />;
}

export const Popup = /* @__PURE__ */ Object.assign(PopupRoot, {
  Trigger: PopupTrigger,
  Content: PopupContent,
  Title: PopupTitle,
  Description: PopupDescription,
  Close: PopupClose,
});
