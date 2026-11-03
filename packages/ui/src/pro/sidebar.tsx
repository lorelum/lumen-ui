import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { cn } from "cn";
import { Button, type ButtonProps } from "../components/button";
import { ScrollArea } from "../components/scroll-area";
import { useControlFocus } from "../components/shared/use-control-focus";

type SidebarState = { collapsed: boolean; toggle: () => void };
const SidebarContext = React.createContext<SidebarState | null>(null);

function useSidebar() {
  const value = React.useContext(SidebarContext);
  if (!value) throw new Error("Sidebar 部件必须放在 Sidebar 内。");
  return value;
}

export type SidebarProps = React.ComponentPropsWithRef<"aside"> & {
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
  collapsed: controlledCollapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  className,
  children,
  ...props
}: SidebarProps) {
  const [internalCollapsed, setInternalCollapsed] = React.useState(defaultCollapsed);
  const collapsed = controlledCollapsed ?? internalCollapsed;
  const toggle = () => {
    if (controlledCollapsed === undefined) setInternalCollapsed(!collapsed);
    onCollapsedChange?.(!collapsed);
  };
  return (
    <SidebarContext.Provider value={{ collapsed, toggle }}>
      <aside
        {...props}
        data-slot="sidebar"
        data-collapsed={collapsed || undefined}
        className={cn(
          "group/sidebar flex h-full min-h-0 w-64 shrink-0 flex-col overflow-hidden border-r border-border bg-sidebar text-sidebar-foreground transition-[width] duration-[var(--control-motion-duration)] ease-[var(--control-motion-easing)] data-collapsed:w-16 motion-reduce:transition-none",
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
      className={cn("flex shrink-0 flex-col gap-2 p-3", className)}
    />
  );
}

function SidebarContent({ className, children, ...props }: SidebarContentProps) {
  return (
    <div {...props} data-slot="sidebar-content" className={cn("min-h-0 flex-1", className)}>
      <ScrollArea className="h-full">
        <ScrollArea.Viewport className="h-full">
          <ScrollArea.Content className="space-y-5 px-3 py-2">{children}</ScrollArea.Content>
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
      className={cn("flex shrink-0 flex-col gap-2 p-3", className)}
    />
  );
}

function SidebarGroup({ label, className, children, ...props }: SidebarGroupProps) {
  const { collapsed } = useSidebar();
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
        className={cn(
          "px-2 pb-1 text-xs font-medium text-muted-foreground",
          collapsed && "sr-only",
        )}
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
  const { collapsed } = useSidebar();
  const focus = useControlFocus({ policy: "button", disabled });
  const itemClass =
    "relative inline-flex h-9 w-full min-w-0 items-center justify-start gap-2.5 rounded-control px-2 text-left text-sm font-normal text-inherit outline-none transition-colors hover:bg-accent data-active:bg-accent data-active:text-accent-foreground data-focus-visible:ring-2 data-focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0";
  return (
    <ButtonPrimitive
      title={collapsed && typeof children === "string" ? children : undefined}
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
          ? (state) => cn(itemClass, className(state))
          : cn(itemClass, className)
      }
    >
      {icon && (
        <span aria-hidden="true" className="flex size-5 shrink-0 items-center justify-center">
          {icon}
        </span>
      )}
      <span className={cn("min-w-0 truncate", collapsed && icon && "sr-only")}>{children}</span>
    </ButtonPrimitive>
  );
}

function SidebarTrigger({ children, onClick, ...props }: SidebarTriggerProps) {
  const { collapsed, toggle } = useSidebar();
  const Icon = collapsed ? PanelLeftOpen : PanelLeftClose;
  return (
    <Button
      variant="clear"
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
