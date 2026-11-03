import type { ReactNode } from "react";
import { AppShell } from "@lorelum/lumen-ui/pro/app-shell";

export function AgentDemo({ appearanceControl }: { appearanceControl: ReactNode }) {
  return (
    <AppShell>
      <AppShell.Header className="flex h-[72px] items-center justify-end px-6">
        {appearanceControl}
      </AppShell.Header>
      <AppShell.Main />
    </AppShell>
  );
}
