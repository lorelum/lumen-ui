import { useEffect, useState } from "react";
import {
  defaultAppearance,
  appearanceReady,
  isAppearanceSettings,
  type AppearanceSettings,
} from "@lorelum/lumen-ui-theme";

export function useAppearance() {
  const embedded =
    window.parent !== window && new URLSearchParams(window.location.search).get("embed") === "1";
  const [settings, setSettings] = useState<AppearanceSettings>(() => ({
    ...defaultAppearance,
    mode: localStorage.getItem("lumen-ui.mode") === "dark" ? "dark" : "light",
  }));
  useEffect(() => {
    if (!embedded) localStorage.setItem("lumen-ui.mode", settings.mode);
  }, [embedded, settings.mode]);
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
    dark: settings.mode === "dark",
    toggleMode: () =>
      setSettings((value) => ({ ...value, mode: value.mode === "dark" ? "light" : "dark" })),
  };
}
