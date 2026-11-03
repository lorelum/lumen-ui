import { useEffect, useState } from "react";
import {
  defaultAppearance,
  appearanceReady,
  isAppearanceSettings,
  restoreAppearance,
  type AppearanceSettings,
} from "@lorelum/lumen-ui-theme";

export function useAppearance() {
  const embedded =
    window.parent !== window && new URLSearchParams(window.location.search).get("embed") === "1";
  const [settings, setSettings] = useState<AppearanceSettings>(() => {
    if (embedded) return defaultAppearance;
    try {
      const saved: unknown = JSON.parse(localStorage.getItem("lumen-ui.appearance") ?? "null");
      if (saved) return restoreAppearance(saved);
      return {
        ...defaultAppearance,
        mode: localStorage.getItem("lumen-ui.mode") === "dark" ? "dark" : "light",
      };
    } catch {
      return defaultAppearance;
    }
  });
  useEffect(() => {
    if (embedded) return;
    try {
      localStorage.setItem("lumen-ui.appearance", JSON.stringify(settings));
    } catch {
      // 浏览器禁用存储时，外观修改仍在本次页面中生效。
    }
  }, [embedded, settings]);
  useEffect(() => {
    if (!embedded) return;
    function receive(event: MessageEvent<unknown>) {
      if (
        event.origin !== location.origin ||
        event.source !== window.parent ||
        !event.data ||
        typeof event.data !== "object"
      )
        return;
      if (
        "type" in event.data &&
        event.data.type === "lumen-ui:appearance" &&
        "settings" in event.data &&
        isAppearanceSettings(event.data.settings)
      )
        setSettings(event.data.settings);
    }
    window.addEventListener("message", receive);
    window.parent.postMessage({ type: appearanceReady }, location.origin);
    return () => window.removeEventListener("message", receive);
  }, [embedded]);
  return {
    settings,
    embedded,
    update: (value: Partial<AppearanceSettings>) =>
      setSettings((previous) => ({ ...previous, ...value })),
    reset: () => setSettings(defaultAppearance),
  };
}
