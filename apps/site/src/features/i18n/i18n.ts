import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import { detectLocaleFromPath, type SiteLocale } from "./locale";
import { siteMessages, type SiteMessages } from "./messages";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: {
      translation: SiteMessages;
    };
  }
}

const initialLocale: SiteLocale =
  typeof window !== "undefined" ? detectLocaleFromPath(window.location.pathname) : "zh";

if (!i18next.isInitialized) {
  void i18next.use(initReactI18next).init({
    resources: {
      zh: { translation: siteMessages.zh },
      en: { translation: siteMessages.en },
    },
    lng: initialLocale,
    fallbackLng: "zh",
    supportedLngs: ["zh", "en"],
    interpolation: {
      escapeValue: false,
    },
  });
}

export { i18next as siteI18n };
