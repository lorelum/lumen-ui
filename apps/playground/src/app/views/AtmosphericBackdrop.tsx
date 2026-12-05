import { cn } from "cn";
import type { ColorScheme } from "@lorelum/lumen-ui-theme";

const GRAIN_TILE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")";

const fields = {
  blue: {
    sidebar: {
      light: [
        "radial-gradient(360px 76% at 0% 96%, rgba(246, 168, 114, 0.48) 0%, rgba(246, 178, 130, 0.2) 45%, transparent 76%)",
        "radial-gradient(320px 60% at 0% 8%, rgba(123, 195, 255, 0.4) 0%, rgba(173, 216, 255, 0.14) 48%, transparent 78%)",
      ].join(", "),
      dark: [
        "radial-gradient(360px 76% at 0% 96%, rgba(217, 119, 66, 0.24) 0%, transparent 74%)",
        "radial-gradient(320px 60% at 0% 8%, rgba(56, 152, 236, 0.24) 0%, transparent 76%)",
      ].join(", "),
    },
    full: {
      light: [
        "radial-gradient(52% 72% at 6% 96%, rgba(246, 168, 114, 0.42) 0%, transparent 74%)",
        "radial-gradient(54% 72% at 96% 14%, rgba(110, 192, 255, 0.36) 0%, transparent 76%)",
        "radial-gradient(46% 52% at 44% 38%, rgba(216, 211, 255, 0.26) 0%, transparent 72%)",
      ].join(", "),
      dark: [
        "radial-gradient(52% 72% at 6% 96%, rgba(194, 102, 56, 0.22) 0%, transparent 74%)",
        "radial-gradient(54% 72% at 96% 14%, rgba(47, 134, 229, 0.24) 0%, transparent 76%)",
        "radial-gradient(46% 52% at 44% 38%, rgba(92, 107, 192, 0.14) 0%, transparent 72%)",
      ].join(", "),
    },
  },
  obsidian: {
    sidebar: {
      light: [
        "radial-gradient(360px 76% at 0% 96%, rgba(168, 162, 158, 0.28) 0%, transparent 74%)",
        "radial-gradient(320px 60% at 0% 8%, rgba(161, 161, 170, 0.24) 0%, transparent 76%)",
      ].join(", "),
      dark: [
        "radial-gradient(360px 76% at 0% 96%, rgba(161, 161, 170, 0.18) 0%, transparent 74%)",
        "radial-gradient(320px 60% at 0% 8%, rgba(113, 113, 122, 0.16) 0%, transparent 76%)",
      ].join(", "),
    },
    full: {
      light: [
        "radial-gradient(52% 72% at 6% 96%, rgba(168, 162, 158, 0.24) 0%, transparent 74%)",
        "radial-gradient(54% 72% at 96% 14%, rgba(161, 161, 170, 0.22) 0%, transparent 76%)",
      ].join(", "),
      dark: [
        "radial-gradient(52% 72% at 6% 96%, rgba(161, 161, 170, 0.16) 0%, transparent 74%)",
        "radial-gradient(54% 72% at 96% 14%, rgba(113, 113, 122, 0.14) 0%, transparent 76%)",
      ].join(", "),
    },
  },
} as const;

/**
 * Pure-CSS atmospheric light-field for standalone playground pages,
 * shifting to monochrome alabaster/graphite mist in Obsidian mode.
 */
export function AtmosphericBackdrop({
  variant = "sidebar",
  colorScheme = "blue",
  className,
}: {
  variant?: "sidebar" | "full";
  colorScheme?: ColorScheme;
  className?: string;
}) {
  const palette = fields[colorScheme][variant];

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden forced-colors:hidden",
        className,
      )}
    >
      <div className="absolute inset-0 dark:hidden" style={{ backgroundImage: palette.light }} />
      <div
        className="hidden absolute inset-0 dark:block"
        style={{ backgroundImage: palette.dark }}
      />
      <div
        className="absolute inset-0 opacity-[0.035] dark:opacity-[0.025]"
        style={{ backgroundImage: GRAIN_TILE, backgroundSize: "160px 160px" }}
      />
    </div>
  );
}
