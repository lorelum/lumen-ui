import { cn } from "cn";
import type { CSSProperties } from "react";
import {
  controlMotionMaterial,
  useMaterial,
  useLumenTheme,
  resolveMaterial,
  type MaterialColor,
  type MaterialInput,
  type UseMaterialOptions,
} from "../../themes";

type Surface = { material: MaterialInput; color?: MaterialColor };

/** 内容留在行为元素上，前景色仍跟随对应材质，而不随表面形变。 */
export function useMotionMaterialInk(rest: Surface, motion: Partial<Surface>) {
  const { theme, mode } = useLumenTheme();
  return {
    "--control-rest-ink": resolveMaterial(rest.material, theme, mode, rest.color).foreground,
    "--control-motion-ink": resolveMaterial(
      motion.material ?? controlMotionMaterial,
      theme,
      mode,
      motion.color,
    ).foreground,
    color: "var(--control-current-ink)",
  } as CSSProperties;
}

/** 持续挂载材质层；行为元素只切换 phase/selected，不在按住时替换材质参数。 */
export function MotionMaterialLayers({
  rest,
  selected,
  motionMaterial,
  motionColor,
  shadow = "sm",
}: {
  rest: Surface;
  selected?: Surface;
  motionMaterial?: MaterialInput;
  motionColor?: MaterialColor;
  shadow?: UseMaterialOptions["shadow"];
}) {
  return (
    <span
      data-motion-highlight=""
      className="pointer-events-none absolute inset-0 rounded-[inherit]"
    >
      <Layer name="rest" {...rest} shadow={shadow} />
      {selected && <Layer name="selected" {...selected} shadow={shadow} />}
      <Layer
        name="active"
        material={motionMaterial ?? controlMotionMaterial}
        color={motionColor}
        shadow={shadow}
      />
    </span>
  );
}

function Layer({
  name,
  material,
  color,
  shadow,
}: Surface & {
  name: "rest" | "selected" | "active";
  shadow: UseMaterialOptions["shadow"];
}) {
  const { className, style, ...props } = useMaterial(material, {
    color,
    shadow,
    surface: "control",
    interactive: false,
  });
  return (
    <span
      {...props}
      aria-hidden="true"
      data-motion-layer={name}
      className={cn(className, "absolute inset-0 rounded-[inherit]")}
      style={style}
    />
  );
}
