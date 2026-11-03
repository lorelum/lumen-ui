import { useState } from "react";
import { Select } from "@lorelum/lumen-ui/components/select";
import { AppShell } from "@lorelum/lumen-ui/pro/app-shell";

type ScrollMode = "body" | "panels";

const rows = Array.from({ length: 14 }, (_, index) => `内容条目 ${index + 1}`);
const scrollModes = [
  { value: "body", label: "Main 自身滚动" },
  { value: "panels", label: "内部面板滚动" },
] as const;

export default function AppShellScroll() {
  const [scroll, setScroll] = useState<ScrollMode>("body");

  return (
    <div className="mx-auto w-full max-w-5xl space-y-3">
      <Select
        items={scrollModes}
        onValueChange={(value) => {
          if (value === "body" || value === "panels") setScroll(value);
        }}
        value={scroll}
      >
        <Select.Trigger aria-label="主内容滚动方式">
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          <Select.Group>
            {scrollModes.map((mode) => (
              <Select.Item key={mode.value} value={mode.value}>
                {mode.label}
              </Select.Item>
            ))}
          </Select.Group>
        </Select.Content>
      </Select>
      <AppShell className="h-[26rem] rounded-xl border border-border bg-background text-foreground">
        <AppShell.Header className="border-b border-border px-5 py-3 text-sm font-medium">
          页头不随主内容滚动
        </AppShell.Header>
        <AppShell.Main scroll={scroll}>
          {scroll === "panels" ? (
            <>
              <div className="shrink-0 border-b border-border px-5 py-3 text-sm">
                面板控制区固定在滚动内容之外
              </div>
              <div className="min-h-0 flex-1 overflow-auto p-5">
                <ContentRows rows={rows} />
              </div>
            </>
          ) : (
            <div className="space-y-3 p-5">
              <ContentRows rows={rows} />
            </div>
          )}
        </AppShell.Main>
      </AppShell>
    </div>
  );
}

function ContentRows({ rows }: { rows: string[] }) {
  return (
    <ul className="space-y-3 text-sm">
      {rows.map((row) => (
        <li key={row} className="border-b border-border pb-3 text-muted-foreground">
          {row}
        </li>
      ))}
    </ul>
  );
}
