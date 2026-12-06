import { useEffect, useMemo } from "react";
import { Outlet } from "@tanstack/react-router";
import { I18nextProvider } from "react-i18next";
import { RootProvider } from "fumadocs-ui/provider/tanstack";
import { appearanceTheme, LumenProvider } from "@lorelum/lumen-ui/themes";
import { Toast } from "@lorelum/lumen-ui/components/toast";
import { AppearanceProvider, useAppearance } from "../features/appearance/appearance-context";
import { siteI18n } from "../features/i18n/i18n";
import { useSiteLocale } from "../features/i18n/locale";
import { SiteSearchProvider } from "../features/search/search-context";
import { SiteSearchDialog } from "../features/search/SiteSearchDialog";

function SiteShell() {
  const { settings } = useAppearance();
  const theme = useMemo(
    () => appearanceTheme(settings),
    // appearanceTheme only depends on color scheme and radius.
    [settings.color, settings.radius],
  );

  useEffect(() => {
    document.documentElement.dataset.colorScheme = settings.color;
  }, [settings.color]);

  return (
    <LumenProvider
      className="min-h-dvh bg-background text-foreground"
      mode={settings.mode}
      pointer={settings.pointer}
      materialMode={settings.materialMode}
      theme={theme}
    >
      <Toast.Provider placement="bottom-end">
        <SiteSearchProvider>
          <Outlet />
          <SiteSearchDialog />
        </SiteSearchProvider>
      </Toast.Provider>
    </LumenProvider>
  );
}

const zhTranslations = {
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
};

export function SiteRoot() {
  const locale = useSiteLocale();

  if (siteI18n.language !== locale) {
    void siteI18n.changeLanguage(locale);
  }

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale]);

  return (
    <I18nextProvider i18n={siteI18n}>
      <RootProvider
        search={{ enabled: false }}
        theme={{ defaultTheme: "light", enableSystem: false, storageKey: "lumen-ui.site-mode" }}
        i18n={{
          locale,
          defaultLanguage: "zh",
          hideLocale: "default-locale",
          translations: locale === "zh" ? zhTranslations : undefined,
        }}
      >
        <AppearanceProvider>
          <SiteShell />
        </AppearanceProvider>
      </RootProvider>
    </I18nextProvider>
  );
}
