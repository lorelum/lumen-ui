import { useRouterState } from "@tanstack/react-router";

export const locales = ["zh", "en"] as const;
export type SiteLocale = (typeof locales)[number];

const englishPrefix = /^\/en(?=\/|[?#]|$)/;

export function detectLocaleFromPath(pathname: string): SiteLocale {
  return englishPrefix.test(pathname) ? "en" : "zh";
}

export function localePath(locale: SiteLocale, path: string): string {
  const absolutePath = path.startsWith("/") ? path : `/${path}`;
  if (locale === "zh") return absolutePath;
  return `/en${absolutePath.replace(/^\/(?=[?#]|$)/, "")}`;
}

export function switchLocalePath(pathname: string, nextLocale: SiteLocale): string {
  return localePath(nextLocale, pathname.replace(englishPrefix, ""));
}

export function useSiteLocale(): SiteLocale {
  return useRouterState({ select: (state) => detectLocaleFromPath(state.location.pathname) });
}
