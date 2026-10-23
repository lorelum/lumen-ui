import * as React from "react";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { useLumenTheme, useMaterial, type MaterialInput } from "../themes";
import { ChevronRightIcon, CheckIcon } from "lucide-react";

const menuItemClassName =
  "group/menu-item relative flex min-h-9 cursor-default items-center gap-2.5 rounded-md px-2.5 py-2 text-sm leading-5 font-medium tracking-[-0.01em] outline-none select-none transition-colors duration-100 data-highlighted:bg-primary data-highlighted:text-primary-foreground data-inset:ps-9 data-disabled:pointer-events-none data-disabled:opacity-40 motion-reduce:transition-none forced-colors:data-highlighted:outline forced-colors:data-highlighted:outline-1 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

function mergeClassName<State>(
  base: string,
  className: string | ((state: State) => string | undefined) | undefined,
) {
  return typeof className === "function"
    ? (state: State) => cn(base, className(state))
    : cn(base, className);
}

function DropdownMenu({ ...props }: MenuPrimitive.Root.Props) {
  return <MenuPrimitive.Root data-slot="dropdown-menu" {...props} />;
}

function DropdownMenuPortal({ container, ...props }: MenuPrimitive.Portal.Props) {
  const { portalContainer } = useLumenTheme();
  return (
    <MenuPrimitive.Portal
      data-slot="dropdown-menu-portal"
      container={container ?? portalContainer ?? undefined}
      {...props}
    />
  );
}

function DropdownMenuTrigger({ ...props }: MenuPrimitive.Trigger.Props) {
  return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />;
}

function DropdownMenuContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 8,
  portalContainer,
  className,
  material = "panel",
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
  } = useMaterial(material, { shadow: "lg" });
  // 淡出后保持透明，避免等待材质过渡结束时闪回。
  const baseClassName =
    "max-h-(--available-height) w-56 max-w-(--available-width) origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-xl p-1.5 duration-150 outline-none data-[side=bottom]:slide-in-from-top-1 data-[side=inline-end]:slide-in-from-left-1 data-[side=inline-start]:slide-in-from-right-1 data-[side=left]:slide-in-from-right-1 data-[side=right]:slide-in-from-left-1 data-[side=top]:slide-in-from-bottom-1 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:overflow-hidden data-closed:fade-out-0 data-closed:zoom-out-95 data-closed:fill-mode-forwards data-instant:animate-none motion-reduce:animate-none";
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
          data-slot="dropdown-menu-content"
          className={surfaceClassName}
          style={surfaceStyle}
          {...mergeProps<"div">(surfaceProps, props)}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function DropdownMenuGroup({ className, ...props }: MenuPrimitive.Group.Props) {
  return (
    <MenuPrimitive.Group
      data-slot="dropdown-menu-group"
      className={mergeClassName("flex flex-col gap-0.5", className)}
      {...props}
    />
  );
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: MenuPrimitive.GroupLabel.Props & {
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={mergeClassName(
        "px-2.5 pt-2 pb-1.5 text-xs leading-4 font-medium text-muted-foreground data-inset:ps-9",
        className,
      )}
      {...props}
    />
  );
}

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: MenuPrimitive.Item.Props & {
  inset?: boolean;
  variant?: "default" | "destructive";
}) {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={mergeClassName(
        cn(
          menuItemClassName,
          "data-[variant=destructive]:text-destructive data-[variant=destructive]:data-highlighted:bg-destructive data-[variant=destructive]:data-highlighted:text-primary-foreground",
        ),
        className,
      )}
      {...props}
    />
  );
}

function DropdownMenuSub({ ...props }: MenuPrimitive.SubmenuRoot.Props) {
  return <MenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub" {...props} />;
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: MenuPrimitive.SubmenuTrigger.Props & {
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={mergeClassName(
        cn(menuItemClassName, "data-popup-open:bg-primary data-popup-open:text-primary-foreground"),
        className,
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon aria-hidden="true" className="ms-auto opacity-60 rtl:rotate-180" />
    </MenuPrimitive.SubmenuTrigger>
  );
}

function DropdownMenuSubContent({
  align = "start",
  alignOffset = -6,
  side = "right",
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof DropdownMenuContent>) {
  return (
    <DropdownMenuContent
      data-slot="dropdown-menu-sub-content"
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

function DropdownMenuCheckboxItem({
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
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset}
      className={mergeClassName(cn(menuItemClassName, "pe-9"), className)}
      checked={checked}
      {...props}
    >
      <span
        className="pointer-events-none absolute end-2.5 flex size-4 items-center justify-center text-primary group-data-highlighted/menu-item:text-primary-foreground"
        data-slot="dropdown-menu-checkbox-item-indicator"
      >
        <MenuPrimitive.CheckboxItemIndicator>
          <CheckIcon aria-hidden="true" strokeWidth={2.5} />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  );
}

function DropdownMenuRadioGroup({ className, ...props }: MenuPrimitive.RadioGroup.Props) {
  return (
    <MenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      className={mergeClassName("flex flex-col gap-0.5", className)}
      {...props}
    />
  );
}

function DropdownMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: MenuPrimitive.RadioItem.Props & {
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset}
      className={mergeClassName(cn(menuItemClassName, "pe-9"), className)}
      {...props}
    >
      <span
        className="pointer-events-none absolute end-2.5 flex size-4 items-center justify-center text-primary group-data-highlighted/menu-item:text-primary-foreground"
        data-slot="dropdown-menu-radio-item-indicator"
      >
        <MenuPrimitive.RadioItemIndicator>
          <CheckIcon aria-hidden="true" strokeWidth={2.5} />
        </MenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </MenuPrimitive.RadioItem>
  );
}

function DropdownMenuSeparator({ className, ...props }: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={mergeClassName("mx-2.5 my-1.5 h-px bg-current/10", className)}
      {...props}
    />
  );
}

function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(
        "ms-auto ps-5 text-xs leading-none font-normal tracking-wide text-current opacity-55",
        className,
      )}
      {...props}
    />
  );
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
};
