import { AppShell } from "@lorelum/lumen-ui/pro/app-shell";

const rows = Array.from({ length: 12 }, (_, index) => `主内容条目 ${index + 1}`);

export default function AppShellBasic() {
  return (
    <AppShell className="mx-auto h-[28rem] w-full max-w-5xl rounded-xl border border-border bg-background text-foreground">
      <AppShell.Navigation className="w-44 border-r border-border p-4">
        <p className="text-sm font-medium">导航区域</p>
      </AppShell.Navigation>
      <AppShell.Header className="flex items-center justify-between border-b border-border px-5 py-3">
        <h2 className="text-sm font-medium">应用页头</h2>
        <span className="text-xs text-muted-foreground">固定在第一行</span>
      </AppShell.Header>
      <AppShell.Main className="p-5">
        <h3 className="mb-4 text-base font-medium">主内容由 main 自身滚动</h3>
        <ul className="space-y-3 text-sm">
          {rows.map((row) => (
            <li key={row} className="border-b border-border pb-3 text-muted-foreground">
              {row}
            </li>
          ))}
        </ul>
      </AppShell.Main>
      <AppShell.Aside className="w-52 border-l border-border p-4">
        <h3 className="text-sm font-medium">辅助侧栏</h3>
        <p className="mt-2 text-sm text-muted-foreground">位于主内容右侧。</p>
      </AppShell.Aside>
    </AppShell>
  );
}
