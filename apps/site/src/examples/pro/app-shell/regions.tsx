import { useState } from "react";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { Field } from "@lorelum/lumen-ui/components/field";
import { AppShell } from "@lorelum/lumen-ui/pro/app-shell";

export default function AppShellRegions() {
  const [showNavigation, setShowNavigation] = useState(true);
  const [showAside, setShowAside] = useState(true);

  return (
    <div className="mx-auto w-full max-w-5xl space-y-3">
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        <Field orientation="horizontal">
          <Checkbox
            checked={showNavigation}
            id="app-shell-show-navigation"
            onCheckedChange={(checked) => setShowNavigation(checked === true)}
          />
          <Field.Label htmlFor="app-shell-show-navigation">显示 Navigation</Field.Label>
        </Field>
        <Field orientation="horizontal">
          <Checkbox
            checked={showAside}
            id="app-shell-show-aside"
            onCheckedChange={(checked) => setShowAside(checked === true)}
          />
          <Field.Label htmlFor="app-shell-show-aside">显示 Aside</Field.Label>
        </Field>
      </div>
      <AppShell className="h-[26rem] rounded-xl border border-border bg-background text-foreground">
        {showNavigation ? (
          <AppShell.Navigation className="w-44 border-r border-border p-4">
            导航区域由调用方按需渲染。
          </AppShell.Navigation>
        ) : null}
        <AppShell.Header className="border-b border-border px-5 py-3 text-sm font-medium">
          页头
        </AppShell.Header>
        <AppShell.Main className="p-5 text-sm leading-6">
          不显示某个区域时，对应的 auto 列宽会收缩为零。
        </AppShell.Main>
        {showAside ? (
          <AppShell.Aside className="w-52 border-l border-border p-4 text-sm">
            辅助侧栏可独立显示或隐藏。
          </AppShell.Aside>
        ) : null}
      </AppShell>
    </div>
  );
}
