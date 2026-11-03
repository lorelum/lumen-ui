import { Outlet } from "@tanstack/react-router";
import { RootProvider } from "fumadocs-ui/provider/tanstack";
import { appearanceStyle, LumenProvider } from "@lorelum/lumen-ui/themes";
import { AppearanceProvider, useAppearance } from "../features/appearance/appearance-context";
function SiteShell() {
  const { settings } = useAppearance();
  return (
    <LumenProvider
      className="min-h-dvh bg-background text-foreground"
      mode={settings.mode}
      pointer={settings.pointer}
      style={appearanceStyle(settings) as React.CSSProperties}
    >
      <Outlet />
    </LumenProvider>
  );
}
export function SiteRoot() {
  return (
    <RootProvider
      search={{ enabled: false }}
      theme={{ defaultTheme: "light", enableSystem: false, storageKey: "lumen-ui.site-mode" }}
      i18n={{
        locale: "zh",
        translations: {
          "Copy Markdown(page actions)": "复制 Markdown",
          "Copied Markdown(page actions)": "已复制 Markdown",
          "Open(page actions)": "打开",
          "View as Markdown(page actions)": "查看 Markdown",
          "Open in Scira AI(page actions)": "在 Scira AI 中打开",
          "Open in ChatGPT(page actions)": "在 ChatGPT 中打开",
          "Open in Claude(page actions)": "在 Claude 中打开",
          "Open in Cursor(page actions)": "在 Cursor 中打开",
          "On this page(table of contents)": "本页内容",
          "Table of Contents(inline table of contents)": "目录",
          "No Headings(table of contents)": "暂无章节",
          "Copy Text(code block)(aria-label)": "复制代码",
          "Copied Text(code block)(aria-label)": "已复制",
          "Copy Anchor Link(heading anchor)(aria-label)": "复制章节链接",
          "Copied Anchor Link(heading anchor)(aria-label)": "章节链接已复制",
          "Next Page(pagination)": "下一页",
          "Previous Page(pagination)": "上一页",
          "Toggle Theme(theme switcher)(aria-label)": "切换模式",
          "Light(theme switcher)(aria-label)": "亮色",
          "Dark(theme switcher)(aria-label)": "暗色",
          "System(theme switcher)(aria-label)": "跟随系统",
          "Open Sidebar(sidebar)(aria-label)": "打开侧栏",
          "Close Sidebar(sidebar)(aria-label)": "关闭侧栏",
          "Close Sidebar(aria-label)": "关闭侧栏",
          "Collapse Sidebar(sidebar)(aria-label)": "收起侧栏",
          "Toggle Menu(mobile menu)(aria-label)": "切换菜单",
        },
      }}
    >
      <AppearanceProvider>
        <SiteShell />
      </AppearanceProvider>
    </RootProvider>
  );
}
