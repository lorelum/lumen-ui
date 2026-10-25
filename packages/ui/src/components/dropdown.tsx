"use client";

import * as React from "react";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { useLumenTheme, useMaterial, type MaterialInput } from "../themes";
import { ChevronRightIcon, CheckIcon } from "lucide-react";

const menuItemClassName =
  "group/menu-item relative flex min-h-9 min-w-0 cursor-default items-center gap-2.5 rounded-md px-2.5 py-2 text-sm leading-5 font-medium tracking-[-0.01em] outline-none select-none transition-colors duration-100 data-highlighted:bg-accent data-inset:ps-9 data-disabled:pointer-events-none data-disabled:opacity-40 motion-reduce:transition-none forced-colors:data-highlighted:outline forced-colors:data-highlighted:outline-1 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

function mergeClassName<State>(
  base: string,
  className: string | ((state: State) => string | undefined) | undefined,
) {
  return typeof className === "function"
    ? (state: State) => cn(base, className(state))
    : cn(base, className);
}

function DropdownRoot({ ...props }: MenuPrimitive.Root.Props) {
  return <MenuPrimitive.Root data-slot="dropdown" {...props} />;
}

function DropdownPortal({ container, ...props }: MenuPrimitive.Portal.Props) {
  const { portalContainer } = useLumenTheme();
  return (
    <MenuPrimitive.Portal
      data-slot="dropdown-portal"
      container={container ?? portalContainer ?? undefined}
      {...props}
    />
  );
}

function DropdownTrigger({ ...props }: MenuPrimitive.Trigger.Props) {
  return <MenuPrimitive.Trigger data-slot="dropdown-trigger" {...props} />;
}

function DropdownContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 8,
  portalContainer,
  className,
  material = {
    preset: "panel",
    tint: "var(--popover)",
    edgeTintStrength: 0,
    foreground: "var(--popover-foreground)",
  },
  style,
  ...props
}: MenuPrimitive.Popup.Props & {
  material?: MaterialInput;
  portalContainer?: MenuPrimitive.Portal.Props["container"];
} & Pick<MenuPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
  const theme = useLumenTheme();
  const {
    className: materialClassName,
    style: materialStyle,
    ...surfaceProps
  } = useMaterial(material, { shadow: "lg", interactive: false });
  // 淡出后保持透明，避免等待材质过渡结束时闪回。
  const baseClassName =
    "max-h-(--available-height) w-max min-w-[min(14rem,var(--available-width))] max-w-(--available-width) origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-xl p-1.5 duration-150 outline-none data-[side=bottom]:slide-in-from-top-1 data-[side=inline-end]:slide-in-from-left-1 data-[side=inline-start]:slide-in-from-right-1 data-[side=left]:slide-in-from-right-1 data-[side=right]:slide-in-from-left-1 data-[side=top]:slide-in-from-bottom-1 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:overflow-hidden data-closed:fade-out-0 data-closed:zoom-out-95 data-closed:fill-mode-forwards data-instant:animate-none motion-reduce:animate-none";
  const surfaceClassName = mergeClassName(cn(materialClassName, baseClassName), className);
  const surfaceStyle: MenuPrimitive.Popup.Props["style"] =
    typeof style === "function"
      ? (state) => ({ ...materialStyle, ...style(state) })
      : { ...materialStyle, ...style };
  return (
    <MenuPrimitive.Portal container={portalContainer ?? theme.portalContainer ?? undefined}>
      <MenuPrimitive.Positioner
        className="isolate z-50 outline-none"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
      >
        <MenuPrimitive.Popup
          data-slot="dropdown-content"
          className={surfaceClassName}
          style={surfaceStyle}
          {...mergeProps<"div">(surfaceProps, props)}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function DropdownGroup({ className, ...props }: MenuPrimitive.Group.Props) {
  return (
    <MenuPrimitive.Group
      data-slot="dropdown-group"
      className={mergeClassName("flex flex-col gap-0.5", className)}
      {...props}
    />
  );
}

function DropdownLabel({
  className,
  inset,
  ...props
}: MenuPrimitive.GroupLabel.Props & {
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="dropdown-label"
      data-inset={inset}
      className={mergeClassName(
        "px-2.5 pt-2 pb-1.5 text-xs leading-4 font-medium text-muted-foreground data-inset:ps-9",
        className,
      )}
      {...props}
    />
  );
}

function DropdownItem({
  className,
  inset,
  color = "default",
  ...props
}: MenuPrimitive.Item.Props & {
  inset?: boolean;
  color?: "default" | "danger";
}) {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-item"
      data-inset={inset}
      data-color={color}
      className={mergeClassName(
        cn(
          menuItemClassName,
          "data-[color=danger]:text-destructive data-[color=danger]:data-highlighted:bg-destructive/10 data-[color=danger]:data-highlighted:text-destructive",
        ),
        className,
      )}
      {...props}
    />
  );
}

function DropdownSub({ ...props }: MenuPrimitive.SubmenuRoot.Props) {
  return <MenuPrimitive.SubmenuRoot data-slot="dropdown-sub" {...props} />;
}

function DropdownSubTrigger({
  className,
  inset,
  children,
  ...props
}: MenuPrimitive.SubmenuTrigger.Props & {
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="dropdown-sub-trigger"
      data-inset={inset}
      className={mergeClassName(cn(menuItemClassName, "data-popup-open:bg-accent"), className)}
      {...props}
    >
      {children}
      <ChevronRightIcon aria-hidden="true" className="ms-auto opacity-60 rtl:rotate-180" />
    </MenuPrimitive.SubmenuTrigger>
  );
}

function DropdownSubContent({
  align = "start",
  alignOffset = -6,
  side = "right",
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof DropdownContent>) {
  return (
    <DropdownContent
      data-slot="dropdown-sub-content"
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

function DropdownCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: MenuPrimitive.CheckboxItem.Props & {
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="dropdown-checkbox-item"
      data-inset={inset}
      className={mergeClassName(cn(menuItemClassName, "pe-9"), className)}
      checked={checked}
      {...props}
    >
      <span
        className="pointer-events-none absolute end-2.5 flex size-4 items-center justify-center"
        data-slot="dropdown-checkbox-item-indicator"
      >
        <MenuPrimitive.CheckboxItemIndicator>
          <CheckIcon aria-hidden="true" strokeWidth={2.5} />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  );
}

function DropdownRadioGroup({ className, ...props }: MenuPrimitive.RadioGroup.Props) {
  return (
    <MenuPrimitive.RadioGroup
      data-slot="dropdown-radio-group"
      className={mergeClassName("flex flex-col gap-0.5", className)}
      {...props}
    />
  );
}

function DropdownRadioItem({
  className,
  children,
  inset,
  ...props
}: MenuPrimitive.RadioItem.Props & {
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-radio-item"
      data-inset={inset}
      className={mergeClassName(cn(menuItemClassName, "pe-9"), className)}
      {...props}
    >
      <span
        className="pointer-events-none absolute end-2.5 flex size-4 items-center justify-center"
        data-slot="dropdown-radio-item-indicator"
      >
        <MenuPrimitive.RadioItemIndicator>
          <CheckIcon aria-hidden="true" strokeWidth={2.5} />
        </MenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </MenuPrimitive.RadioItem>
  );
}

function DropdownSeparator({ className, ...props }: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-separator"
      className={mergeClassName("mx-2.5 my-1.5 h-px bg-current/10", className)}
      {...props}
    />
  );
}

function DropdownShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-shortcut"
      className={cn(
        "ms-auto shrink-0 ps-5 text-xs leading-none font-normal tracking-wide text-current opacity-55",
        className,
      )}
      {...props}
    />
  );
}

export const Dropdown = /* @__PURE__ */ Object.assign(DropdownRoot, {
  Portal: DropdownPortal,
  Trigger: DropdownTrigger,
  Content: DropdownContent,
  Group: DropdownGroup,
  Label: DropdownLabel,
  Item: DropdownItem,
  CheckboxItem: DropdownCheckboxItem,
  RadioGroup: DropdownRadioGroup,
  RadioItem: DropdownRadioItem,
  Separator: DropdownSeparator,
  Shortcut: DropdownShortcut,
  Sub: DropdownSub,
  SubTrigger: DropdownSubTrigger,
  SubContent: DropdownSubContent,
});
