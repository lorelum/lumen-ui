"use client";

import { Popover as PopupPrimitive } from "@base-ui/react/popover";
import { useDirection } from "@base-ui/react/direction-provider";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { useLumenTheme, useMaterial, type MaterialInput } from "../themes";
import { PopupSurface, popupArrowClassName } from "./shared/popup-surface";

export type PopupProps<Payload = unknown> = PopupPrimitive.Root.Props<Payload>;
export type PopupTriggerProps<Payload = unknown> = PopupPrimitive.Trigger.Props<Payload>;
export type PopupCloseProps = PopupPrimitive.Close.Props;
export type PopupTitleProps = PopupPrimitive.Title.Props;
export type PopupDescriptionProps = PopupPrimitive.Description.Props;
export type PopupContentProps = PopupPrimitive.Popup.Props & {
  material?: MaterialInput;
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
  return <PopupPrimitive.Trigger data-slot="popup-trigger" {...props} />;
}

function PopupContent({
  showArrow = false,
  children,
  side = "bottom",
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
}: PopupContentProps) {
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
    "flex w-72 max-w-(--available-width) origin-(--transform-origin) flex-col gap-3 rounded-xl p-4 text-sm outline-none transition-[opacity,scale] duration-150 ease-out data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 data-instant:transition-none motion-reduce:transition-none",
  );
  return (
    <PopupPrimitive.Portal
      className="contents"
      container={portalContainer ?? themeContainer ?? undefined}
    >
      <PopupPrimitive.Positioner
        side={physicalSide}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionBoundary={collisionBoundary}
        collisionPadding={collisionPadding}
        positionMethod="fixed"
        className="isolate z-50"
      >
        <PopupPrimitive.Popup
          {...mergeProps<"div">(surface, props)}
          data-slot="popup-content"
          data-material-shape={showArrow ? "host" : undefined}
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
      </PopupPrimitive.Positioner>
    </PopupPrimitive.Portal>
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
  return <PopupPrimitive.Close data-slot="popup-close" {...props} />;
}

export const Popup = /* @__PURE__ */ Object.assign(PopupRoot, {
  Trigger: PopupTrigger,
  Content: PopupContent,
  Title: PopupTitle,
  Description: PopupDescription,
  Close: PopupClose,
});
