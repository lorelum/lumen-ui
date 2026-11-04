import { createContext, useContext } from "react";
import type { ModelSelectorModel } from "./model";

export const ModelSelectorContext = createContext<{
  items: readonly ModelSelectorModel[];
  groupByProvider: boolean;
  loading: boolean;
} | null>(null);

export function useModelSelector() {
  const context = useContext(ModelSelectorContext);
  if (!context) throw new Error("ModelSelector parts must be used inside ModelSelector.");
  return context;
}
