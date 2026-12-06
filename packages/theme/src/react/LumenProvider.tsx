import { useMemo, useState, type ComponentProps, type CSSProperties } from "react";
import type { MaterialMode, ThemeDefinition, ThemeVariables } from "../materials/types";
import { useScrollbarActivity } from "./use-scrollbar-activity";
import { ThemeContext, useLumenTheme } from "./theme-context";

function stripOverridden(
  inherited: ThemeVariables | undefined,
  overrides: ThemeVariables | undefined,
): ThemeVariables | undefined {
  if (!inherited || !overrides) return inherited;
  const next = { ...inherited };
  for (const key of Object.keys(overrides) as Array<keyof ThemeVariables>) {
    delete next[key];
  }
  return next;
}

export interface LumenProviderProps extends ComponentProps<"div"> {
  theme?: ThemeDefinition;
  mode?: "light" | "dark";
  pointer?: boolean;
  /** 全局或局部材质降级档位：optical 保留光学玻璃、reduced 关闭模糊并收紧透光、flat 切换为纯平面轮廓。 */
  materialMode?: MaterialMode;
}

export function LumenProvider({
  theme,
  mode,
  pointer,
  materialMode,
  className,
  style,
  children,
  ...props
}: LumenProviderProps) {
  const parent = useLumenTheme();
  const [portalContainer, setPortalContainer] = useState<HTMLDivElement | null>(null);
  useScrollbarActivity(portalContainer?.parentElement ?? null);
  const resolvedMode = mode ?? parent.mode;
  const resolvedPointer = pointer ?? parent.pointer;
  const resolvedMaterialMode = materialMode ?? parent.materialMode;
  const resolvedTheme = useMemo<ThemeDefinition>(() => {
    const materials = { ...parent.theme.materials };
    for (const [name, override] of Object.entries(theme?.materials ?? {})) {
      const inherited = materials[name];
      materials[name] = {
        ...inherited,
        ...override,
        light: { ...inherited?.light, ...override.light },
        dark: { ...inherited?.dark, ...override.dark },
      };
    }
    return {
      materials,
      variables: {
        default: { ...parent.theme.variables?.default, ...theme?.variables?.default },
        light: {
          ...stripOverridden(parent.theme.variables?.light, theme?.variables?.default),
          ...theme?.variables?.light,
        },
        dark: {
          ...stripOverridden(parent.theme.variables?.dark, theme?.variables?.default),
          ...theme?.variables?.dark,
        },
      },
    };
  }, [parent.theme, theme]);
  const value = useMemo(
    () => ({
      mode: resolvedMode,
      pointer: resolvedPointer,
      materialMode: resolvedMaterialMode,
      theme: resolvedTheme,
      portalContainer,
    }),
    [resolvedMode, resolvedPointer, resolvedMaterialMode, resolvedTheme, portalContainer],
  );
  return (
    <ThemeContext value={value}>
      <div
        {...props}
        className={["lumen-ui", resolvedMode === "dark" && "dark", className]
          .filter(Boolean)
          .join(" ")}
        data-preset="linen"
        data-material-mode={resolvedMaterialMode}
        style={
          {
            ...resolvedTheme.variables?.default,
            ...resolvedTheme.variables?.[resolvedMode],
            "--lumen-action-cursor": resolvedPointer ? "pointer" : "default",
            colorScheme: resolvedMode,
            ...style,
          } as CSSProperties
        }
      >
        {children}
        <div ref={setPortalContainer} data-slot="theme-portals" style={{ display: "contents" }} />
      </div>
    </ThemeContext>
  );
}
