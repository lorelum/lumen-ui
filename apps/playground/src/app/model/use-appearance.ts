import { useEffect, useState } from "react";

export function useAppearance() {
  const [dark, setDark] = useState(() => localStorage.getItem("lum-ui.mode") === "dark");
  useEffect(() => {
    localStorage.setItem("lum-ui.mode", dark ? "dark" : "light");
  }, [dark]);
  return { dark, toggleMode: () => setDark((value) => !value) };
}
