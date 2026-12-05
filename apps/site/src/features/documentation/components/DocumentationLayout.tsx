import { Outlet } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { getDocsTree } from "../../../lib/source";
import { SearchTrigger, SiteUtilityControls } from "../../../app/SiteHeader";
import { SiteWordmark } from "../../../app/SiteWordmark";
import { localePath, useSiteLocale } from "../../i18n/locale";

export function DocumentationLayout() {
  const locale = useSiteLocale();
  const { t } = useTranslation();

  return (
    <DocsLayout
      tree={getDocsTree(locale)}
      nav={{ title: <SiteWordmark />, url: localePath(locale, "/") }}
      links={[
        { text: t("nav.examples"), url: localePath(locale, "/#example") },
        { text: t("nav.materials"), url: localePath(locale, "/lumen") },
      ]}
      themeSwitch={{ enabled: false }}
      sidebar={{
        footer: (
          <div className="flex w-full items-center justify-between pt-1">
            <SiteUtilityControls compact className="w-full justify-between" />
          </div>
        ),
      }}
      searchToggle={{
        components: {
          sm: <SearchTrigger compact />,
          lg: <SearchTrigger className="w-full" />,
        },
      }}
    >
      <Outlet />
    </DocsLayout>
  );
}
