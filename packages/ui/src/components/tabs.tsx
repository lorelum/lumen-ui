import * as React from "react";
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { mergeProps } from "@base-ui/react/merge-props";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { useLumenTheme, useMaterial, type MaterialInput } from "../themes";
import { createTabsMotionController, TabsMotionContext } from "./tabs/motion";
import { useTabsScroll } from "./tabs/use-tabs-scroll";
import { TabsScrollControls } from "./tabs/scroll-controls";
import { useTabsDrag } from "./tabs/use-tabs-drag";
import {
  tabsPresets,
  tabsRadii,
  type TabsRadius,
  resolveTabsSurface,
  type TabsIndicatorShape,
  type TabsTrackVariant,
} from "./tabs/presets";

import { TabsAppearanceContext, type TabsColor } from "./tabs/context";
import { TabsIndicator, hasTabsIndicator, type TabsIndicatorProps } from "./tabs/indicator";

function TabsRoot({ className, orientation = "horizontal", ...props }: TabsPrimitive.Root.Props) {
  const motion = React.useMemo(() => createTabsMotionController(orientation), []);
  motion.orientation = orientation;
  const rootClassName: TabsPrimitive.Root.Props["className"] =
    typeof className === "function"
      ? (state) =>
          cn(
            "group/tabs flex min-w-0 max-w-full items-start gap-2 data-[orientation=horizontal]:flex-col",
            className(state),
          )
      : cn(
          "group/tabs flex min-w-0 max-w-full items-start gap-2 data-[orientation=horizontal]:flex-col",
          className,
        );

  return (
    <TabsMotionContext.Provider value={motion}>
      <TabsPrimitive.Root
        data-slot="tabs"
        data-orientation={orientation}
        orientation={orientation}
        className={rootClassName}
        {...props}
      />
    </TabsMotionContext.Provider>
  );
}

const tabsListVariants = cva(
  "group/tabs-list [--tabs-selected-ink:var(--tabs-rest-ink,var(--foreground))] has-[[data-tabs-motion-phase]]:[--tabs-selected-ink:var(--tabs-motion-ink,var(--foreground))] relative isolate inline-grid grid-rows-[minmax(0,1fr)] h-fit min-h-12 min-w-0 max-w-full w-fit shrink-0 self-start rounded-[var(--tabs-track-radius)] text-muted-foreground group-data-[orientation=vertical]/tabs:min-w-40",
  {
    variants: {
      variant: {
        default: "",
        flat: "",
        line: "rounded-none",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type TabsListProps = Omit<TabsPrimitive.List.Props, "color"> &
  VariantProps<typeof tabsListVariants> & {
    overflow?: "scroll" | "visible";
    sizing?: "content" | "equal";
    radius?: TabsRadius;
    trackVariant?: TabsTrackVariant;
    trackColor?: TabsColor;
    material?: MaterialInput;
    color?: TabsColor;
  };

const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(function TabsList(
  {
    className,
    overflow = "scroll",
    sizing = "content",
    radius,
    trackVariant,
    trackColor,
    material,
    color = "default",
    style,
    variant = "default",
    ...props
  },
  forwardedRef,
) {
  const motion = React.useContext(TabsMotionContext);
  if (!motion) throw new Error("TabsList must be rendered inside Tabs.");
  const { theme, mode } = useLumenTheme();
  const preset = tabsPresets[variant ?? "default"];
  const track = resolveTabsSurface(
    preset.track,
    { variant: trackVariant, material, color: trackColor ?? color },
    theme,
    mode,
  );
  const {
    className: materialClassName,
    style: materialStyle,
    ...surfaceProps
  } = useMaterial(track.material, {
    color: trackColor ?? color,
    shadow: track.shadow,
    surface: track.surface,
    interactive: false,
  });
  const dragProps = useTabsDrag(motion, motion.orientation);
  const scrolling = useTabsScroll(
    dragProps.ref,
    motion.viewportRef,
    motion.contentRef,
    overflow === "scroll",
    motion.orientation,
  );
  const listRef = React.useCallback(
    (element: HTMLDivElement | null) => {
      dragProps.ref.current = element;
      if (!element) return;
      let forwardedCleanup: void | (() => void);
      if (typeof forwardedRef === "function") {
        forwardedCleanup = forwardedRef(element);
      } else if (forwardedRef) {
        forwardedRef.current = element;
      }
      return () => {
        dragProps.ref.current = null;
        if (typeof forwardedCleanup === "function") {
          forwardedCleanup();
        } else if (typeof forwardedRef === "function") {
          forwardedRef(null);
        } else if (forwardedRef?.current === element) {
          forwardedRef.current = null;
        }
      };
    },
    [dragProps.ref, forwardedRef],
  );
  const baseClassName = tabsListVariants({ variant });
  const surfaceClassName: TabsPrimitive.List.Props["className"] =
    typeof className === "function"
      ? (state) => cn(baseClassName, className(state))
      : cn(baseClassName, className);
  const radiusStyle = {
    "--tabs-radius": tabsRadii[radius ?? "full"],
    "--tabs-track-radius":
      motion.orientation === "vertical" ? "min(var(--tabs-radius), 1.5rem)" : "var(--tabs-radius)",
  } as React.CSSProperties;
  const surfaceStyle: TabsPrimitive.List.Props["style"] =
    typeof style === "function"
      ? (state) => ({ ...materialStyle, ...radiusStyle, ...style(state) })
      : { ...materialStyle, ...radiusStyle, ...style };

  return (
    <TabsAppearanceContext value={{ preset, color }}>
      <TabsPrimitive.List
        ref={listRef}
        data-slot="tabs-list"
        data-variant={variant}
        data-sizing={motion.orientation === "vertical" ? "content" : sizing}
        data-overflow={overflow}
        data-material={surfaceProps["data-material"]}
        data-color={color}
        className={surfaceClassName}
        style={surfaceStyle}
        {...mergeProps<"div">(props, {
          onPointerDown: dragProps.onPointerDown,
          onClickCapture: dragProps.onClickCapture,
          onKeyDownCapture: dragProps.onKeyDownCapture,
          onBlurCapture: dragProps.onBlurCapture,
        })}
      >
        {materialClassName && (
          <span
            {...surfaceProps}
            aria-hidden="true"
            data-slot="tabs-track"
            className={cn(
              materialClassName,
              "pointer-events-none absolute",
              preset.shape === "line"
                ? cn(
                    "rounded-[var(--tabs-radius)]",
                    motion.orientation === "horizontal"
                      ? "inset-x-1 bottom-1 h-[var(--tabs-line-size)]"
                      : "inset-y-1 left-1 w-[var(--tabs-line-size)]",
                  )
                : "inset-0 rounded-[inherit]",
            )}
            style={materialStyle}
          />
        )}
        <div
          ref={motion.viewportRef}
          data-slot="tabs-viewport"
          className="relative min-h-0 min-w-0 rounded-[inherit] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden group-data-[overflowing=true]/tabs-list:overflow-auto"
        >
          <div
            ref={motion.contentRef}
            data-slot="tabs-content"
            className={cn(
              "relative flex min-h-full min-w-full items-center p-1",
              motion.orientation === "horizontal"
                ? "h-full w-max"
                : "w-full flex-col items-stretch",
              sizing === "equal" &&
                motion.orientation === "horizontal" &&
                "grid w-full grid-flow-col auto-cols-fr",
            )}
          >
            {props.children}
            {!hasTabsIndicator(props.children) && <TabsIndicator />}
          </div>
        </div>
        {scrolling.overflowing && (
          <TabsScrollControls
            vertical={motion.orientation === "vertical"}
            previous={scrolling.previous}
            next={scrolling.next}
            onScroll={scrolling.scroll}
          />
        )}
      </TabsPrimitive.List>
    </TabsAppearanceContext>
  );
});

function TabsTrigger({ className, style, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      data-lumen-action=""
      className={(state) =>
        cn(
          "relative z-10 inline-flex h-10 min-h-10 flex-none items-center justify-center gap-1.5 rounded-[max(0px,calc(var(--tabs-radius)-4px))] px-3.5 py-1 text-[13px] font-medium whitespace-nowrap text-foreground/60 transition-colors hover:text-foreground outline-none focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-current group-data-[tabs-pointer]/tabs-list:focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
          "group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start",
          "data-active:text-foreground group-data-[material]/tabs-list:text-(--lumen-ink) group-data-[sizing=equal]/tabs-list:min-w-0 group-data-[sizing=equal]/tabs-list:w-full group-data-[sizing=equal]/tabs-list:h-full",
          typeof className === "function" ? className(state) : className,
        )
      }
      style={(state) => ({
        ...(state.active ? { color: "var(--tabs-selected-ink)" } : {}),
        ...(typeof style === "function" ? style(state) : style),
      })}
      {...props}
    />
  );
}

export const Tabs = /* @__PURE__ */ Object.assign(TabsRoot, {
  List: TabsList,
  Trigger: TabsTrigger,
  Indicator: TabsIndicator,
});

export { tabsListVariants };
export type {
  TabsListProps,
  TabsIndicatorProps,
  TabsColor,
  TabsIndicatorShape,
  TabsTrackVariant,
  TabsRadius,
};
