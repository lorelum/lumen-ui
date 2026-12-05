import type { ColorScheme } from "@lorelum/lumen-ui-theme";
import { AtmosphericBackdrop } from "../../../app/views/AtmosphericBackdrop";

/**
 * Unified seamless painterly atmospheric light-field behind the Agent workbench,
 * replacing fragmented per-quadrant blobs that caused visible seams.
 */
export function AgentBackdrop({
  region,
  colorScheme = "blue",
}: {
  region?: string;
  colorScheme?: ColorScheme;
}) {
  if (region && region !== "shell") return null;
  return <AtmosphericBackdrop variant="full" colorScheme={colorScheme} />;
}
