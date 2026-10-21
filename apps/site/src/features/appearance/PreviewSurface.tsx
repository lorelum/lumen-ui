import type { CSSProperties, ReactNode } from "react";
import { cn } from "cn";
import { appearanceStyle, LumenProvider, useLumenTheme } from "@lorelum/lumen-ui/themes";
import { useAppearance } from "./appearance-context";
import tahoeFlow from "../lumen/assets/tahoe-flow.svg";

export const colorPreviewBackgroundStyle: CSSProperties = {
  background: `#0386be url("${tahoeFlow}") center / cover no-repeat`,
};

export function PreviewSurface({
  children,
  className,
  background,
}: {
  children: ReactNode;
  className?: string;
  background?: "white" | "black" | "color";
}) {
  const { settings } = useAppearance();
  const mode = background === "black" ? "dark" : background === "white" ? "light" : settings.mode;
  return (
    <LumenProvider
      className={cn(
        "not-prose flex items-center justify-center bg-background p-8 text-foreground [&>*:not([data-slot])]:max-w-full",
        "data-[background=white]:bg-white data-[background=black]:bg-black",
        className,
      )}
      mode={mode}
      data-background={background}
      style={{
        ...(appearanceStyle({ ...settings, mode }) as CSSProperties),
        ...(background === "color" ? colorPreviewBackgroundStyle : {}),
      }}
    >
      {children}
    </LumenProvider>
  );
}
export function usePreviewPortal() {
  return useLumenTheme().portalContainer;
}
