"use client";

import { createContext, useContext, useId } from "react";
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { useDirection } from "@base-ui/react/direction-provider";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { TooltipSurface } from "./tooltip/surface";
import { useLumenTheme, useMaterial, type MaterialInput } from "../themes";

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
  material = {
    preset: "panel",
    tint: "var(--popover)",
    foreground: "var(--popover-foreground)",
    edgeTintStrength: 0,
  },
  className,
  style,
  ...props
}: TooltipContentProps) {
  const descriptionId = useContext(TooltipDescriptionContext);
  const { portalContainer: themeContainer } = useLumenTheme();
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
  const {
    className: materialClass,
    style: materialStyle,
    ...surface
  } = useMaterial(material, { interactive: false, surface: "control", shadow: "md" });
  const classes = cn(
    materialClass,
    "w-max max-w-[min(18rem,var(--available-width))] origin-(--transform-origin) rounded-lg px-3 py-2 text-xs leading-relaxed text-pretty break-words outline-none transition-[opacity,scale] duration-150 data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 data-instant:transition-none motion-reduce:transition-none",
  );
  return (
    <TooltipPrimitive.Portal
      className="contents"
      container={portalContainer ?? themeContainer ?? undefined}
    >
      <TooltipPrimitive.Positioner
        side={physicalSide}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionBoundary={collisionBoundary}
        collisionPadding={collisionPadding}
        positionMethod="fixed"
        className="isolate z-50 transition-[top,left,right,bottom,transform] duration-250 ease-out data-instant:transition-none motion-reduce:transition-none"
      >
        <TooltipPrimitive.Popup
          {...mergeProps<"div">(surface, props)}
          data-slot="tooltip-content"
          data-material-shape={showArrow ? "host" : undefined}
          id={descriptionId}
          role="tooltip"
          className={
            typeof className === "function"
              ? (state) => cn(classes, className(state))
              : cn(classes, className)
          }
          style={
            typeof style === "function"
              ? (state) => ({ ...materialStyle, ...style(state) })
              : { ...materialStyle, ...style }
          }
        >
          {showArrow && <TooltipSurface />}
          {children}
          {showArrow && (
            <TooltipPrimitive.Arrow
              data-slot="tooltip-arrow"
              className="pointer-events-none h-1.5 w-3 data-[side=top]:-bottom-1.5 data-[side=bottom]:-top-1.5 data-[side=bottom]:rotate-180 data-[side=left]:-right-[9px] data-[side=left]:-rotate-90 data-[side=right]:-left-[9px] data-[side=right]:rotate-90"
            ></TooltipPrimitive.Arrow>
          )}
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}

export const Tooltip = /* @__PURE__ */ Object.assign(TooltipRoot, {
  Trigger: TooltipTrigger,
  Content: TooltipContent,
  Provider: TooltipPrimitive.Provider,
});
