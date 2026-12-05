import type { ReactNode } from "react";
import { cn } from "cn";
import { useAppearance } from "../appearance/appearance-context";

const GRAIN_TILE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")";

const lightBlueField = [
  "radial-gradient(58% 72% at 6% 94%, rgba(244, 152, 90, 0.58) 0%, rgba(247, 178, 128, 0.28) 40%, transparent 74%)",
  "radial-gradient(62% 74% at 96% 24%, rgba(102, 186, 255, 0.46) 0%, rgba(154, 212, 255, 0.18) 46%, transparent 76%)",
  "radial-gradient(54% 56% at 48% 42%, rgba(208, 214, 255, 0.34) 0%, transparent 72%)",
].join(", ");

const darkBlueField = [
  "radial-gradient(58% 72% at 8% 94%, rgba(217, 119, 66, 0.26) 0%, rgba(217, 119, 66, 0.08) 42%, transparent 74%)",
  "radial-gradient(62% 74% at 94% 24%, rgba(56, 152, 236, 0.28) 0%, rgba(56, 152, 236, 0.09) 46%, transparent 76%)",
  "radial-gradient(50% 54% at 48% 44%, rgba(99, 102, 241, 0.14) 0%, transparent 72%)",
].join(", ");

const lightObsidianField = [
  "radial-gradient(58% 72% at 8% 94%, rgba(168, 162, 158, 0.26) 0%, rgba(168, 162, 158, 0.09) 42%, transparent 74%)",
  "radial-gradient(62% 74% at 94% 24%, rgba(161, 161, 170, 0.24) 0%, rgba(161, 161, 170, 0.08) 46%, transparent 76%)",
  "radial-gradient(52% 52% at 48% 40%, rgba(212, 212, 216, 0.26) 0%, transparent 70%)",
].join(", ");

const darkObsidianField = [
  "radial-gradient(58% 72% at 8% 94%, rgba(161, 161, 170, 0.16) 0%, transparent 72%)",
  "radial-gradient(62% 74% at 94% 24%, rgba(113, 113, 122, 0.16) 0%, transparent 74%)",
  "radial-gradient(50% 50% at 48% 42%, rgba(255, 255, 255, 0.05) 0%, transparent 68%)",
].join(", ");

/**
 * Pure-CSS painterly atmospheric light-field (sunlit apricot + glacier sky,
 * shifting to monochrome alabaster/graphite mist in Obsidian mode).
 * Uses layered radial gradients and a tiny cached grain tile instead of large
 * GPU blur surfaces or live full-viewport SVG filters.
 */
export function AtmosphericCanvas({
  children,
  variant = "hero",
  className,
}: {
  children: ReactNode;
  variant?: "hero" | "template";
  className?: string;
}) {
  const { settings } = useAppearance();
  const isObsidian = settings.color === "obsidian";
  const isDark = settings.mode === "dark";

  const backgroundImage = isObsidian
    ? isDark
      ? darkObsidianField
      : lightObsidianField
    : isDark
      ? darkBlueField
      : lightBlueField;

  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-[2rem]",
        variant === "template"
          ? "border border-border/50 bg-[#f6f7f9] dark:border-white/[0.08] dark:bg-[#141518]"
          : "border border-border/50 bg-[#f7f8fa] dark:border-white/[0.08] dark:bg-[#131417]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden forced-colors:hidden"
      >
        <div className="absolute inset-0" style={{ backgroundImage }} />
        <div
          className={cn(
            "absolute inset-x-0 top-0 bg-gradient-to-b from-background via-background/72 to-transparent",
            variant === "template" ? "h-56" : "h-28",
          )}
        />
        <div
          className="absolute inset-0 opacity-[0.04] dark:opacity-[0.03]"
          style={{ backgroundImage: GRAIN_TILE, backgroundSize: "160px 160px" }}
        />
      </div>

      {children}
    </div>
  );
}
