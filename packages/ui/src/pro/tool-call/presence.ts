import type { Collapsible } from "@base-ui/react/collapsible";

/** Keep detail content present while the disclosure participates in its transition. */
export function isToolCallContentPresent(
  state: Pick<Collapsible.Root.State, "open" | "transitionStatus">,
) {
  // Closing first commits with idle (or starting), then advances to ending in rAF.
  // Only undefined indicates that the closed disclosure has finished its exit.
  return state.open || state.transitionStatus !== undefined;
}
