import * as React from "react";
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cn } from "cn";
import {
  controlMaterial,
  useLumenTheme,
  useMaterial,
  type ControlSurface,
  type MaterialInput,
} from "../../themes";
import { TabsAppearanceContext, type TabsColor } from "./context";
import { TabsMotionContext } from "./motion";
import { resolveTabsSurface, tabsRadii, type TabsRadius, type TabsIndicatorShape } from "./presets";

export type TabsIndicatorProps = Omit<TabsPrimitive.Indicator.Props, "color"> & {
  variant?: ControlSurface;
  material?: MaterialInput;
  color?: TabsColor;
  motionVariant?: ControlSurface;
  motionMaterial?: MaterialInput;
  motionColor?: TabsColor;
  shape?: TabsIndicatorShape;
  allowOverflow?: boolean;
  radius?: TabsRadius;
};

export const TabsIndicator = React.forwardRef<HTMLSpanElement, TabsIndicatorProps>(
  function TabsIndicator(
    {
      variant,
      material,
      color,
      motionVariant,
      motionMaterial,
      motionColor,
      shape,
      allowOverflow = false,
      radius,
      style,
      className,
      children,
      ...props
    },
    forwardedRef,
  ) {
    const appearance = React.useContext(TabsAppearanceContext);
    const motion = React.useContext(TabsMotionContext);
    if (!appearance || !motion) throw new Error("TabsIndicator must be rendered inside TabsList.");
    const { theme, mode } = useLumenTheme();
    const resolvedShape = shape ?? appearance.preset.shape;
    const restColor = color ?? appearance.color;
    const activeColor = motionColor ?? restColor;
    const rest = resolveTabsSurface(
      appearance.preset.indicator,
      { variant, material, color: restColor },
      theme,
      mode,
    );
    const active = resolveTabsSurface(
      appearance.preset.motion,
      { variant: motionVariant, material: motionMaterial, color: activeColor },
      theme,
      mode,
    );
    const {
      className: restClassName,
      style: restStyle,
      ...restProps
    } = useMaterial(rest.material, {
      color: restColor,
      shadow: rest.shadow,
      surface: rest.surface,
      interactive: false,
    });
    const {
      className: activeClassName,
      style: activeStyle,
      ...activeProps
    } = useMaterial(active.material, {
      color: activeColor,
      shadow: active.shadow,
      surface: active.surface,
      interactive: false,
    });
    const ink = (style: React.CSSProperties | undefined) =>
      (style as React.CSSProperties & { "--lumen-ink"?: string })?.["--lumen-ink"];
    const restInk =
      resolvedShape === "line"
        ? ((typeof material === "object" ? material.foreground : undefined) ??
          controlMaterial("glass", restColor, theme, mode).foreground)
        : ink(restStyle);
    const activeInk =
      resolvedShape === "line"
        ? typeof motionMaterial === "object"
          ? motionMaterial.foreground
          : undefined
        : ink(activeStyle);
    const indicatorRef = React.useCallback(
      (element: HTMLSpanElement | null) => {
        motion.indicatorRef.current = element;
        if (!element) return;
        // Indicator 拥有表面与文字色；把文字变量交给同一列表中的标签使用。
        const list = element.closest<HTMLElement>('[data-slot="tabs-list"]');
        list?.style.setProperty("--tabs-rest-ink", restInk ?? "var(--foreground)");
        list?.style.setProperty("--tabs-motion-ink", activeInk ?? "var(--foreground)");
        let cleanup: void | (() => void);
        if (typeof forwardedRef === "function") cleanup = forwardedRef(element);
        else if (forwardedRef) forwardedRef.current = element;
        return () => {
          if (motion.indicatorRef.current === element) motion.indicatorRef.current = null;
          list?.style.removeProperty("--tabs-rest-ink");
          list?.style.removeProperty("--tabs-motion-ink");
          if (typeof cleanup === "function") cleanup();
          else if (typeof forwardedRef === "function") forwardedRef(null);
          else if (forwardedRef?.current === element) forwardedRef.current = null;
        };
      },
      [motion, forwardedRef, restInk, activeInk],
    );
    const baseClassName =
      "absolute top-0 left-0 z-0 rounded-[max(0px,calc(var(--tabs-radius)-4px))] pointer-events-none";
    const radiusStyle: React.CSSProperties =
      radius === undefined
        ? {}
        : {
            borderRadius: tabsRadii[radius],
          };
    return (
      <TabsPrimitive.Indicator
        {...props}
        ref={indicatorRef}
        data-slot="tabs-indicator"
        data-indicator-shape={resolvedShape}
        data-allow-overflow={allowOverflow ? "" : undefined}
        aria-hidden="true"
        style={(state) => {
          const viewport = motion.viewportRef.current;
          const content = motion.contentRef.current;
          // Base UI 给出相对于 List 的位置；Indicator 与标签同在内容层，转成内容坐标后由浏览器一起滚动。
          const position = state.activeTabPosition;
          const coordinates =
            position && viewport && content
              ? {
                  "--active-tab-left": `${position.left + viewport.scrollLeft - viewport.offsetLeft - content.offsetLeft}px`,
                  "--active-tab-top": `${position.top + viewport.scrollTop - viewport.offsetTop - content.offsetTop}px`,
                }
              : {};
          return {
            ...coordinates,
            ...radiusStyle,
            ...(typeof style === "function" ? style(state) : style),
          } as React.CSSProperties;
        }}
        className={
          typeof className === "function"
            ? (state) => cn(baseClassName, className(state))
            : cn(baseClassName, className)
        }
      >
        <span data-slot="tabs-highlight" className="absolute inset-0 rounded-[inherit]">
          {children === undefined ? (
            <>
              <span
                {...restProps}
                data-tabs-indicator-layer="rest"
                aria-hidden="true"
                className={cn(
                  restClassName,
                  "absolute inset-0 rounded-[inherit] pointer-events-none",
                )}
                style={restStyle}
              />
              <span
                {...activeProps}
                data-tabs-indicator-layer="active"
                aria-hidden="true"
                className={cn(
                  activeClassName,
                  "absolute inset-0 rounded-[inherit] pointer-events-none",
                )}
                style={activeStyle}
              />
            </>
          ) : (
            children
          )}
        </span>
      </TabsPrimitive.Indicator>
    );
  },
);

/** slot 放在 List 的直接子级；Fragment 不增加 DOM 层级。 */
export function hasTabsIndicator(children: React.ReactNode): boolean {
  return React.Children.toArray(children).some(
    (child) =>
      React.isValidElement<{ children?: React.ReactNode }>(child) &&
      (child.type === TabsIndicator ||
        (child.type === React.Fragment && hasTabsIndicator(child.props.children))),
  );
}
