"use client";

import { createContext, useContext, useId } from "react";
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { FloatingContent, useFloatingSide } from "./shared/floating-content";
import { PopupSurface, popupArrowClassName } from "./shared/popup-surface";
import type { MaterialInput } from "../themes";

export type TooltipProps<Payload = unknown> = TooltipPrimitive.Root.Props<Payload>;
export type TooltipTriggerProps<Payload = unknown> = TooltipPrimitive.Trigger.Props<Payload>;
export type TooltipProviderProps = TooltipPrimitive.Provider.Props;
export type TooltipContentProps = Omit<TooltipPrimitive.Popup.Props, "id" | "role"> & {
  material?: MaterialInput;
  showArrow?: boolean;
  portalContainer?: TooltipPrimitive.Portal.Props["container"];
} & Pick<
    TooltipPrimitive.Positioner.Props,
    "side" | "align" | "sideOffset" | "alignOffset" | "collisionBoundary" | "collisionPadding"
  >;

const TooltipDescriptionContext = createContext<string | undefined>(undefined);

function TooltipRoot<Payload>(props: TooltipProps<Payload>) {
  const descriptionId = useId();
  return (
    <TooltipDescriptionContext value={descriptionId}>
      <TooltipPrimitive.Root {...props} />
    </TooltipDescriptionContext>
  );
}

function TooltipTrigger<Payload>({
  "aria-describedby": describedBy,
  ...props
}: TooltipTriggerProps<Payload>) {
  const descriptionId = useContext(TooltipDescriptionContext);
  return (
    <TooltipPrimitive.Trigger
      {...props}
      data-slot="tooltip-trigger"
      data-lumen-action="auto"
      aria-describedby={[describedBy, descriptionId].filter(Boolean).join(" ") || undefined}
    />
  );
}

function TooltipContent({
  showArrow = true,
  children,
  side = "top",
  align = "center",
  sideOffset = 8,
  alignOffset = 0,
  collisionBoundary,
  collisionPadding = 8,
  portalContainer,
  material,
  ...props
}: TooltipContentProps) {
  const descriptionId = useContext(TooltipDescriptionContext);
  const physicalSide = useFloatingSide(side);
  return (
    <FloatingContent<TooltipPrimitive.Popup.State>
      appearance="tooltip"
      material={material}
      portal={<TooltipPrimitive.Portal container={portalContainer} />}
      positioner={
        <TooltipPrimitive.Positioner
          side={physicalSide}
          align={align}
          sideOffset={sideOffset}
          alignOffset={alignOffset}
          collisionBoundary={collisionBoundary}
          collisionPadding={collisionPadding}
        />
      }
      popup={
        <TooltipPrimitive.Popup
          {...props}
          data-slot="tooltip-content"
          data-material-shape={showArrow ? "host" : undefined}
          id={descriptionId}
          role="tooltip"
        >
          {showArrow && <PopupSurface />}
          {children}
          {showArrow && (
            <TooltipPrimitive.Arrow
              data-slot="tooltip-arrow"
              data-popup-arrow=""
              className={popupArrowClassName}
            />
          )}
        </TooltipPrimitive.Popup>
      }
    />
  );
}

export const Tooltip = /* @__PURE__ */ Object.assign(TooltipRoot, {
  Trigger: TooltipTrigger,
  Content: TooltipContent,
  Provider: TooltipPrimitive.Provider,
});
