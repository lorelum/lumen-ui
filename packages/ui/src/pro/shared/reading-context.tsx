import { createContext, useContext } from "react";
const noReadingContext = { beginReading() {} };
export const ConversationReadingContext = createContext<{ beginReading: () => void } | null>(null);
export function useConversationReading() {
  return useContext(ConversationReadingContext) ?? noReadingContext;
}
