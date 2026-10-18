import { createContext, useContext, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "cn";
import { appearanceStyle } from "@lorelum/theme";
import { useAppearance } from "./appearance-context";
const PortalContext = createContext<HTMLElement | null>(null);
export function PreviewSurface({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { settings } = useAppearance();
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  return (
    <div
      className={cn(
        "lorelum-ui preview-surface not-prose",
        settings.mode === "dark" && "dark",
        className,
      )}
      data-preset={settings.preset}
      style={appearanceStyle(settings) as CSSProperties}
    >
      <PortalContext value={container}>
        {children}
        <div ref={setContainer} />
      </PortalContext>
    </div>
  );
}
export function usePreviewPortal() {
  return useContext(PortalContext);
}
