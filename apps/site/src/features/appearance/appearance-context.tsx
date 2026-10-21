import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useTheme } from "fumadocs-ui/provider/base";
import {
  defaultAppearance,
  isAppearanceSettings,
  type AppearanceSettings,
} from "@lorelum/lumen-ui-theme";

type SettingsUpdate = Partial<Omit<AppearanceSettings, "mode">> & { mode?: "light" | "dark" };
interface AppearanceContextValue {
  settings: AppearanceSettings;
  update: (value: SettingsUpdate) => void;
  reset: () => void;
}
const AppearanceContext = createContext<AppearanceContextValue | null>(null);
function readSettings() {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem("lumen-ui.appearance") ?? "null");
    return isAppearanceSettings(saved) ? saved : defaultAppearance;
  } catch {
    return defaultAppearance;
  }
}
export function AppearanceProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState(() => {
    const saved = readSettings();
    return { preset: saved.preset, color: saved.color, radius: saved.radius };
  });
  const { resolvedTheme, setTheme } = useTheme();
  const settings: AppearanceSettings = {
    ...preferences,
    mode: resolvedTheme === "dark" ? "dark" : "light",
  };
  const mode = settings.mode;
  useEffect(() => {
    localStorage.setItem("lumen-ui.appearance", JSON.stringify({ ...preferences, mode }));
  }, [preferences, mode]);
  function update(value: SettingsUpdate) {
    if (value.mode) setTheme(value.mode);
    const { mode: _mode, ...patch } = value;
    setPreferences((previous) => ({ ...previous, ...patch }));
  }
  return (
    <AppearanceContext
      value={{
        settings,
        update,
        reset: () => {
          setPreferences({
            preset: defaultAppearance.preset,
            color: defaultAppearance.color,
            radius: defaultAppearance.radius,
          });
          setTheme(defaultAppearance.mode);
        },
      }}
    >
      {children}
    </AppearanceContext>
  );
}
export function useAppearance() {
  const value = useContext(AppearanceContext);
  if (!value) throw new Error("外观控件需要放在 AppearanceProvider 中");
  return value;
}
