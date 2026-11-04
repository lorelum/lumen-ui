import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { cn } from "cn";
import { Button, type ButtonProps } from "../components/button";
import { Tooltip } from "../components/tooltip";
import { useSurfaceMaterial } from "../components/shared/use-surface-material";
import { panelMaterials } from "../components/shared/panel-material";
import type { MaterialInput } from "../themes";
import { ScrollArea } from "../components/scroll-area";
import { useControlFocus } from "../components/shared/use-control-focus";

export type SidebarCollapseMode = "icon" | "hidden" | "none";
type SidebarState = { collapsed: boolean; collapseMode: SidebarCollapseMode; toggle: () => void };
const SidebarContext = React.createContext<SidebarState | null>(null);

function useSidebar() {
  const value = React.useContext(SidebarContext);
  if (!value) throw new Error("Sidebar 部件必须放在 Sidebar 内。");
  return value;
}

export type SidebarProps = React.ComponentPropsWithRef<"aside"> & {
  variant?: "default" | "plain";
  material?: MaterialInput;
  collapseMode?: SidebarCollapseMode;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
};
export type SidebarHeaderProps = React.ComponentPropsWithRef<"div">;
export type SidebarContentProps = React.ComponentPropsWithRef<"div">;
export type SidebarFooterProps = React.ComponentPropsWithRef<"div">;
export type SidebarGroupProps = React.ComponentPropsWithRef<"section"> & {
  label: React.ReactNode;
};
export type SidebarItemProps = ButtonPrimitive.Props & { icon?: React.ReactNode; active?: boolean };
export type SidebarTriggerProps = ButtonProps;

function SidebarRoot({
  variant = "default",
  material,
  style,
  collapseMode = "icon",
  collapsed: controlledCollapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  className,
  children,
  ...props
}: SidebarProps) {
  const effectiveMaterial = material ?? panelMaterials[variant];
  const {
    className: materialClassName,
    style: materialStyle,
    ...surfaceProps
  } = useSurfaceMaterial(effectiveMaterial, { interactive: false, shadow: "none" });
  const [internalCollapsed, setInternalCollapsed] = React.useState(defaultCollapsed);
  const collapsed = collapseMode !== "none" && (controlledCollapsed ?? internalCollapsed);
  const hidden = collapsed && collapseMode === "hidden";
  const toggle = () => {
    if (collapseMode === "none") return;
    if (controlledCollapsed === undefined) setInternalCollapsed(!collapsed);
    onCollapsedChange?.(!collapsed);
  };
  return (
    <SidebarContext.Provider value={{ collapsed, collapseMode, toggle }}>
      <aside
        {...mergeProps<"aside">(surfaceProps, props)}
        data-slot="sidebar"
        data-variant={variant}
        style={{ ...materialStyle, ...style }}
        data-collapsed={collapsed || undefined}
        data-collapse-mode={collapseMode}
        data-state={collapsed ? collapseMode : "expanded"}
        inert={hidden || props.inert || undefined}
        aria-hidden={hidden || props["aria-hidden"] || undefined}
        className={cn(
          materialClassName,
          "group/sidebar relative flex h-full min-h-0 min-w-0 w-(--sidebar-width) shrink-0 flex-col overflow-hidden [--sidebar-width:16rem] [--sidebar-icon-width:4rem] [--sidebar-item-size:2.5rem] [--sidebar-padding:calc((var(--sidebar-icon-width)_-_var(--sidebar-item-size))/2)] after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:w-px after:bg-separator transition-[width] duration-[var(--control-motion-duration)] ease-[var(--control-motion-easing)] data-[state=icon]:w-(--sidebar-icon-width) data-[state=hidden]:w-0 data-[state=hidden]:after:hidden motion-reduce:transition-none",
          className,
        )}
      >
        {children}
      </aside>
    </SidebarContext.Provider>
  );
}

function SidebarHeader({ className, ...props }: SidebarHeaderProps) {
  return (
    <div
      {...props}
      data-slot="sidebar-header"
      className={cn("flex shrink-0 flex-col gap-2 px-(--sidebar-padding) py-3", className)}
    />
  );
}

function SidebarContent({ className, children, ...props }: SidebarContentProps) {
  return (
    <div {...props} data-slot="sidebar-content" className={cn("min-h-0 flex-1", className)}>
      <ScrollArea className="h-full">
        <ScrollArea.Viewport className="h-full">
          <ScrollArea.Content className="space-y-5 px-(--sidebar-padding) py-2">
            {children}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar />
      </ScrollArea>
    </div>
  );
}

function SidebarFooter({ className, ...props }: SidebarFooterProps) {
  return (
    <div
      {...props}
      data-slot="sidebar-footer"
      className={cn("flex shrink-0 flex-col gap-2 px-(--sidebar-padding) py-3", className)}
    />
  );
}

function SidebarGroup({ label, className, children, ...props }: SidebarGroupProps) {
  const { collapsed, collapseMode } = useSidebar();
  const iconOnly = collapsed && collapseMode === "icon";
  const labelId = React.useId();
  return (
    <section
      {...props}
      data-slot="sidebar-group"
      aria-labelledby={labelId}
      className={cn("space-y-1", className)}
    >
      <h2
        id={labelId}
        className={cn("px-2 pb-1 text-xs font-medium text-muted-foreground", iconOnly && "sr-only")}
      >
        {label}
      </h2>
      <div className="flex flex-col gap-1">{children}</div>
    </section>
  );
}

function SidebarItem({
  icon,
  active = false,
  children,
  className,
  style,
  disabled = false,
  ...props
}: SidebarItemProps) {
  const { collapsed, collapseMode } = useSidebar();
  const iconOnly = collapsed && collapseMode === "icon";
  const focus = useControlFocus({ policy: "button", disabled });
  const itemClass =
    "relative inline-flex h-9 w-full min-w-0 items-center justify-start gap-2 rounded-control text-left text-sm font-normal text-inherit outline-none transition-colors hover:bg-accent data-active:bg-accent data-active:text-accent-foreground data-focus-visible:ring-2 data-focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0";
  const geometry = iconOnly
    ? "size-(--sidebar-item-size) shrink-0 justify-center gap-0 p-0"
    : icon
      ? "pr-2"
      : "px-2";
  const button = (
    <ButtonPrimitive
      aria-current={active ? "true" : undefined}
      {...mergeProps<"button">(props, focus.focusProps)}
      style={style}
      disabled={disabled}
      data-sidebar-item=""
      data-lumen-action=""
      data-focus-managed=""
      data-active={active || undefined}
      className={
        typeof className === "function"
          ? (state) => cn(itemClass, geometry, className(state))
          : cn(itemClass, geometry, className)
      }
    >
      {icon && (
        <span
          aria-hidden="true"
          className="flex h-5 w-(--sidebar-item-size) shrink-0 items-center justify-center"
        >
          {icon}
        </span>
      )}
      <span className={cn("min-w-0 truncate", iconOnly && icon && "sr-only")}>{children}</span>
    </ButtonPrimitive>
  );
  return (
    <Tooltip disabled={!iconOnly || disabled}>
      <Tooltip.Trigger render={button} />
      <Tooltip.Content side="right">{children}</Tooltip.Content>
    </Tooltip>
  );
}

function SidebarTrigger({ children, onClick, disabled, className, ...props }: SidebarTriggerProps) {
  const { collapsed, collapseMode, toggle } = useSidebar();
  const Icon = collapsed ? PanelLeftOpen : PanelLeftClose;
  return (
    <Button
      variant="glass"
      color="default"
      size="icon-sm"
      aria-label={collapsed ? "展开侧栏" : "收起侧栏"}
      aria-expanded={!collapsed}
      {...props}
      {...mergeProps<"button">(
        {
          onClick: (event) => {
            if (!event.defaultPrevented) toggle();
          },
        },
        { onClick },
      )}
      disabled={disabled || collapseMode === "none"}
      className={
        typeof className === "function"
          ? (state) => cn("size-(--sidebar-item-size) shrink-0 self-start p-0", className(state))
          : cn("size-(--sidebar-item-size) shrink-0 self-start p-0", className)
      }
      data-sidebar-trigger=""
    >
      {children ?? <Icon aria-hidden="true" className="size-4" />}
    </Button>
  );
}

export const Sidebar = Object.assign(SidebarRoot, {
  Header: SidebarHeader,
  Content: SidebarContent,
  Footer: SidebarFooter,
  Group: SidebarGroup,
  Item: SidebarItem,
  Trigger: SidebarTrigger,
});
