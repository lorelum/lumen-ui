import { createContext } from "react";
import type { ToastAppearance } from "./types";
export const ToastAppearanceContext = createContext<
  Required<Pick<ToastAppearance, "variant">> & { type?: string }
>({ variant: "panel" });
