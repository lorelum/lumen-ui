import { useMemo, type CSSProperties, type ReactNode } from "react";
import { cn } from "cn";
import { appearanceTheme, LumenProvider, useLumenTheme } from "@lorelum/lumen-ui/themes";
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
  const mode = background === "white" ? "light" : background === "black" ? "dark" : settings.mode;
  const theme = useMemo(
    () => appearanceTheme({ ...settings, mode }),
    [settings.color, settings.radius, mode],
  );
  return (
    <LumenProvider
      className={cn(
        "not-prose flex min-w-0 max-w-full items-center justify-center bg-background p-8 text-foreground [&>*]:min-w-0 [&>*]:max-w-full",
        "data-[background=white]:bg-white data-[background=black]:bg-black",
        className,
      )}
      mode={mode}
      pointer={settings.pointer}
      materialMode={settings.materialMode}
      theme={theme}
      data-background={background}
      style={background === "color" ? colorPreviewBackgroundStyle : undefined}
    >
      {children}
    </LumenProvider>
  );
}
export function usePreviewPortal() {
  return useLumenTheme().portalContainer;
}
