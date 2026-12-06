import { useMemo } from "react";
import { LumenProvider, appearanceTheme } from "@lorelum/lumen-ui/themes";
import { cn } from "cn";
import { useAppearance } from "./app/model/use-appearance";
import type { DemoKind } from "./app/model/demo";
import { DemoAppearance } from "./app/views/DemoAppearance";
import { DashboardDemo } from "./features/dashboard/views/DashboardDemo";
import { AgentDemo } from "./features/agent/views/AgentDemo";

export function App({ demo }: { demo: DemoKind }) {
  const appearance = useAppearance();
  const theme = useMemo(
    () => appearanceTheme(appearance.settings),
    [appearance.settings.color, appearance.settings.radius],
  );
  const appearanceControl = <DemoAppearance appearance={appearance} />;
  return (
    <LumenProvider
      mode={appearance.settings.mode}
      pointer={appearance.settings.pointer}
      theme={theme}
      className={cn(
        "h-dvh overflow-hidden bg-background text-foreground antialiased",
        "[&_button]:[-webkit-tap-highlight-color:transparent] [&_a]:[-webkit-tap-highlight-color:transparent] [&_input]:[-webkit-tap-highlight-color:transparent]",
        "motion-reduce:[&_*]:animate-none motion-reduce:[&_*::before]:animate-none motion-reduce:[&_*::after]:animate-none",
        "motion-reduce:[&_*]:transition-none motion-reduce:[&_*::before]:transition-none motion-reduce:[&_*::after]:transition-none",
      )}
    >
      {demo === "agent" ? (
        <AgentDemo appearanceControl={appearanceControl} colorScheme={appearance.settings.color} />
      ) : (
        <DashboardDemo
          appearanceControl={appearanceControl}
          colorScheme={appearance.settings.color}
        />
      )}
    </LumenProvider>
  );
}
