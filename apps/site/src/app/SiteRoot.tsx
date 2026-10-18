import { Outlet } from "@tanstack/react-router";
import { RootProvider } from "fumadocs-ui/provider/tanstack";
import { cn } from "cn";
import { appearanceStyle } from "@lorelum/theme";
import { AppearanceProvider, useAppearance } from "../features/appearance/appearance-context";
function SiteShell() {
  const { settings } = useAppearance();
  return (
    <div
      className={cn("site-shell lorelum-ui", settings.mode === "dark" && "dark")}
      data-preset="linen"
      style={appearanceStyle(settings) as React.CSSProperties}
    >
      <Outlet />
    </div>
  );
}
export function SiteRoot() {
  return (
    <RootProvider
      search={{ enabled: false }}
      theme={{ defaultTheme: "light", enableSystem: false, storageKey: "lum-ui.site-mode" }}
      i18n={{
        locale: "zh",
        translations: {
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
