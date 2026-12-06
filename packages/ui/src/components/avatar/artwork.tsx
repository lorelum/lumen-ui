import { useId, type CSSProperties, type ComponentProps } from "react";
import { cn } from "cn";

export interface AvatarArtworkProps extends Omit<ComponentProps<"svg">, "color" | "children"> {
  /** 支持 CSS 颜色和变量；省略时继承 Avatar 的染色。 */
  color?: CSSProperties["color"];
  paused?: boolean;
}

/**
 * 纯矢量柔光球体：用多层柔和径向/线性渐变替代 SVG feGaussianBlur 滤镜与 alpha mask，
 * 避免每帧 CPU 滤镜重光栅化，保持 120fps 合成线程流畅运行。
 */
function AvatarArtwork({ color, paused = false, className, style, ...props }: AvatarArtworkProps) {
  const id = useId().replace(/:/g, "");
  const url = (name: string) => `url(#${id}-${name})`;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 240"
      width="100%"
      height="100%"
      role="img"
      aria-label="玻璃头像"
      data-slot="avatar-artwork"
      data-paused={paused || undefined}
      className={cn("lumen-avatar-artwork block size-full rounded-[inherit]", className)}
      style={
        {
          "--avatar-artwork-tint": color ?? "var(--avatar-artwork-color, var(--primary, #2296f8))",
          "--avatar-artwork-pale": "oklch(from var(--avatar-artwork-tint) 0.95 min(c, 0.03) h)",
          "--avatar-artwork-soft": "oklch(from var(--avatar-artwork-tint) 0.82 min(c, 0.09) h)",
          "--avatar-artwork-core": "oklch(from var(--avatar-artwork-tint) 0.62 min(c, 0.18) h)",
          "--avatar-artwork-iridescence":
            "oklch(from var(--avatar-artwork-tint) 0.84 min(c, 0.1) calc(h + 45))",
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      <defs>
        <clipPath id={`${id}-clip`}>
          <circle cx="120" cy="120" r="120" />
        </clipPath>
        <radialGradient id={`${id}-volume`} cx="40%" cy="28%" r="78%">
          <stop offset="0" stopColor="white" />
          <stop offset="0.45" stopColor="var(--avatar-artwork-pale)" />
          <stop offset="0.82" stopColor="var(--avatar-artwork-soft)" />
          <stop offset="1" stopColor="white" />
        </radialGradient>
        <radialGradient id={`${id}-rear-glow`} cx="52%" cy="46%" r="54%">
          <stop offset="0" stopColor="var(--avatar-artwork-core)" stopOpacity="0.65" />
          <stop offset="0.52" stopColor="var(--avatar-artwork-soft)" stopOpacity="0.48" />
          <stop offset="1" stopColor="var(--avatar-artwork-pale)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-lower-glow`} cx="48%" cy="62%" r="52%">
          <stop offset="0" stopColor="var(--avatar-artwork-iridescence)" stopOpacity="0.58" />
          <stop offset="0.58" stopColor="var(--avatar-artwork-soft)" stopOpacity="0.28" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-core`} x1="0.1" y1="0" x2="0.65" y2="1">
          <stop offset="0" stopColor="var(--avatar-artwork-soft)" stopOpacity="0.18" />
          <stop offset="0.34" stopColor="var(--avatar-artwork-core)" stopOpacity="0.88" />
          <stop offset="0.68" stopColor="var(--avatar-artwork-tint)" stopOpacity="0.72" />
          <stop offset="1" stopColor="var(--avatar-artwork-soft)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-veil`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0.55" />
          <stop offset="0.42" stopColor="var(--avatar-artwork-pale)" stopOpacity="0.78" />
          <stop offset="1" stopColor="white" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id={`${id}-reflection`} x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0" stopColor="white" stopOpacity="0" />
          <stop offset="0.32" stopColor="white" stopOpacity="0.72" />
          <stop offset="0.68" stopColor="var(--avatar-artwork-iridescence)" stopOpacity="0.52" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-bloom`} cx="30%" cy="20%" r="82%">
          <stop offset="0" stopColor="white" stopOpacity="0.64" />
          <stop offset="0.42" stopColor="white" stopOpacity="0" />
          <stop offset="0.86" stopColor="white" stopOpacity="0.08" />
          <stop offset="1" stopColor="white" stopOpacity="0.68" />
        </radialGradient>
      </defs>
      <g clipPath={url("clip")}>
        <circle cx="120" cy="120" r="120" fill={url("volume")} />
        <g className="lumen-avatar-artwork-rear">
          <ellipse cx="118" cy="90" rx="132" ry="86" fill={url("rear-glow")} />
          <ellipse cx="132" cy="176" rx="124" ry="74" fill={url("lower-glow")} />
        </g>
        <g className="lumen-avatar-artwork-core">
          <path
            d="M-20 109C35 42 112 34 176 64C204 77 231 99 261 99L254 160C178 166 135 135 85 126C45 118 8 134-20 109Z"
            fill={url("core")}
          />
          <path
            d="M9 83C70 28 141 32 210 80C169 53 123 49 83 58C49 65 30 74 9 83Z"
            fill={url("reflection")}
          />
        </g>
        <g className="lumen-avatar-artwork-front">
          <path
            d="M-16 127C32 97 76 102 117 119C159 138 198 151 257 145V258H-16Z"
            fill={url("veil")}
          />
          <path
            d="M-8 123C37 100 76 102 117 119C166 140 204 150 248 146"
            fill="none"
            stroke="white"
            strokeOpacity="0.32"
            strokeWidth="1"
          />
        </g>
        <circle cx="120" cy="120" r="120" fill={url("bloom")} />
      </g>
    </svg>
  );
}

export default AvatarArtwork;
