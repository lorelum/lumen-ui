import type { ComponentProps } from "react";

export interface MaterialFocusProps extends Omit<ComponentProps<"span">, "children"> {
  active: boolean;
  /** 关闭外侧柔光，保留材质边缘与表面反馈。 */
  glow?: boolean;
}

/** 放在有定位和圆角的真实表面内，由使用者的焦点状态控制。 */
export function MaterialFocus({ active, glow = true, className, ...props }: MaterialFocusProps) {
  return (
    <span
      {...props}
      aria-hidden="true"
      className={["lumen-material-focus", className].filter(Boolean).join(" ")}
      data-active={active ? "" : undefined}
      data-glow={glow ? undefined : "false"}
    />
  );
}
