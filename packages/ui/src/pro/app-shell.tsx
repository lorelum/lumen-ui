import * as React from "react";
import { cn } from "cn";

export type AppShellProps = React.ComponentPropsWithRef<"div">;
export type AppShellNavigationProps = React.ComponentPropsWithRef<"div">;
export type AppShellHeaderProps = React.ComponentPropsWithRef<"header">;
export type AppShellMainProps = React.ComponentPropsWithRef<"main"> & {
  scroll?: "body" | "panels";
};
export type AppShellAsideProps = React.ComponentPropsWithRef<"aside">;

function AppShellRoot({ className, ...props }: AppShellProps) {
  return (
    <div
      {...props}
      data-slot="app-shell"
      className={cn(
        "grid h-dvh w-full min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] grid-rows-[auto_minmax(0,1fr)] overflow-hidden",
        className,
      )}
    />
  );
}

function AppShellNavigation({ className, ...props }: AppShellNavigationProps) {
  return (
    <div
      {...props}
      data-slot="app-shell-navigation"
      className={cn("col-start-1 row-span-2 row-start-1 min-h-0 min-w-0", className)}
    />
  );
}

function AppShellHeader({ className, ...props }: AppShellHeaderProps) {
  return (
    <header
      {...props}
      data-slot="app-shell-header"
      className={cn("col-span-2 col-start-2 row-start-1 min-w-0", className)}
    />
  );
}

function AppShellMain({ className, scroll = "body", ...props }: AppShellMainProps) {
  const scrollClassName =
    scroll === "panels" ? "flex min-h-0 flex-col overflow-hidden" : "min-h-0 overflow-auto";

  return (
    <main
      {...props}
      data-slot="app-shell-main"
      className={cn("col-start-2 row-start-2 min-w-0", scrollClassName, className)}
    />
  );
}

function AppShellAside({ className, ...props }: AppShellAsideProps) {
  return (
    <aside
      {...props}
      data-slot="app-shell-aside"
      className={cn("col-start-3 row-start-2 min-h-0 min-w-0", className)}
    />
  );
}

export const AppShell = /* @__PURE__ */ Object.assign(AppShellRoot, {
  Navigation: AppShellNavigation,
  Header: AppShellHeader,
  Main: AppShellMain,
  Aside: AppShellAside,
});
