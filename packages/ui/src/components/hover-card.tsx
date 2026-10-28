"use client";

import { PreviewCard as HoverCardPrimitive } from "@base-ui/react/preview-card";
import { useDirection } from "@base-ui/react/direction-provider";
import { FloatingContent } from "./shared/floating-content";
import { PopupSurface, popupArrowClassName } from "./shared/popup-surface";
import type { MaterialInput } from "../themes";

export type HoverCardProps<Payload = unknown> = HoverCardPrimitive.Root.Props<Payload>;
export type HoverCardTriggerProps<Payload = unknown> = HoverCardPrimitive.Trigger.Props<Payload>;
export type HoverCardContentProps = HoverCardPrimitive.Popup.Props & {
  material?: MaterialInput;
  showArrow?: boolean;
  portalContainer?: HoverCardPrimitive.Portal.Props["container"];
} & Pick<
    HoverCardPrimitive.Positioner.Props,
    "side" | "align" | "sideOffset" | "alignOffset" | "collisionBoundary" | "collisionPadding"
  >;

function HoverCardRoot<Payload>(props: HoverCardProps<Payload>) {
  return <HoverCardPrimitive.Root {...props} />;
}
function HoverCardTrigger<Payload>(props: HoverCardTriggerProps<Payload>) {
  return <HoverCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />;
}
function HoverCardContent({
  side = "bottom",
  align = "center",
  sideOffset = 8,
  alignOffset = 0,
  collisionBoundary,
  collisionPadding = 8,
  portalContainer,
  material,
  showArrow = false,
  children,
  ...props
}: HoverCardContentProps) {
  const direction = useDirection();
  const physicalSide =
    side === "inline-start"
      ? direction === "rtl"
        ? "right"
        : "left"
      : side === "inline-end"
        ? direction === "rtl"
          ? "left"
          : "right"
        : side;
  return (
    <FloatingContent<HoverCardPrimitive.Popup.State>
      appearance="hovercard"
      material={material}
      portal={<HoverCardPrimitive.Portal container={portalContainer} />}
      positioner={
        <HoverCardPrimitive.Positioner
          side={physicalSide}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
          collisionBoundary={collisionBoundary}
          collisionPadding={collisionPadding}
        />
      }
      popup={
        <HoverCardPrimitive.Popup
          {...props}
          data-slot="hover-card-content"
          data-material-shape={showArrow ? "host" : undefined}
        >
          {showArrow && <PopupSurface />}
          {children}
          {showArrow && (
            <HoverCardPrimitive.Arrow
              data-slot="hover-card-arrow"
              data-popup-arrow=""
              className={popupArrowClassName}
            />
          )}
        </HoverCardPrimitive.Popup>
      }
    />
  );
}

export const HoverCard = /* @__PURE__ */ Object.assign(HoverCardRoot, {
  Trigger: HoverCardTrigger,
  Content: HoverCardContent,
});
