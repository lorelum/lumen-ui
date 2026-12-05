import { useId, type CSSProperties, type ComponentProps } from "react";
import { cn } from "cn";

export interface AvatarArtworkProps extends Omit<ComponentProps<"svg">, "color" | "children"> {
  /** 支持 CSS 颜色和变量；省略时继承 Avatar 的染色。 */
  color?: CSSProperties["color"];
  paused?: boolean;
}

/** 多层磨砂曲面；渐变与模糊保持静态，只移动内部曲面。 */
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
          "--avatar-artwork-pale": "color-mix(in oklab, var(--avatar-artwork-tint) 12%, white)",
          "--avatar-artwork-soft": "color-mix(in oklab, var(--avatar-artwork-tint) 32%, white)",
          "--avatar-artwork-core": "color-mix(in oklab, var(--avatar-artwork-tint) 85%, white)",
          "--avatar-artwork-iridescence":
            "color-mix(in oklab, var(--avatar-artwork-tint) 35%, #d7bfff)",
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      <defs>
        <radialGradient id={`${id}-volume`} cx="43%" cy="30%" r="76%">
          <stop stopColor="white" />
          <stop offset="0.46" stopColor="var(--avatar-artwork-pale)" />
          <stop offset="0.83" stopColor="var(--avatar-artwork-soft)" />
          <stop offset="1" stopColor="white" />
        </radialGradient>
        <linearGradient id={`${id}-rear`} x1="0" y1="0" x2="0.7" y2="1">
          <stop stopColor="white" stopOpacity="0.9" />
          <stop offset="0.38" stopColor="var(--avatar-artwork-soft)" />
          <stop offset="0.75" stopColor="var(--avatar-artwork-core)" stopOpacity="0.7" />
          <stop offset="1" stopColor="var(--avatar-artwork-pale)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-core`} x1="0.1" y1="0" x2="0.6" y2="1">
          <stop stopColor="var(--avatar-artwork-soft)" stopOpacity="0.3" />
          <stop offset="0.32" stopColor="var(--avatar-artwork-core)" />
          <stop offset="0.62" stopColor="var(--avatar-artwork-tint)" stopOpacity="0.88" />
          <stop offset="1" stopColor="var(--avatar-artwork-soft)" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id={`${id}-veil`} x1="0" y1="0" x2="0.35" y2="1">
          <stop stopColor="white" stopOpacity="0.43" />
          <stop offset="0.25" stopColor="var(--avatar-artwork-pale)" stopOpacity="0.6" />
          <stop offset="0.65" stopColor="var(--avatar-artwork-pale)" stopOpacity="0.92" />
          <stop offset="1" stopColor="white" stopOpacity="0.58" />
        </linearGradient>
        <linearGradient id={`${id}-reflection`} x1="0" y1="0" x2="1" y2="0.6">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset="0.3" stopColor="white" stopOpacity="0.65" />
          <stop offset="0.67" stopColor="var(--avatar-artwork-iridescence)" stopOpacity="0.58" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-edge`}>
          <stop offset="0.89" stopColor="white" />
          <stop offset="0.985" stopColor="white" stopOpacity="0.9" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-bloom`} cx="30%" cy="20%" r="82%">
          <stop stopColor="white" stopOpacity="0.62" />
          <stop offset="0.42" stopColor="white" stopOpacity="0" />
          <stop offset="0.88" stopColor="white" stopOpacity="0.08" />
          <stop offset="1" stopColor="white" stopOpacity="0.65" />
        </radialGradient>
        <mask id={`${id}-sphere`}>
          <circle cx="120" cy="120" r="118" fill={url("edge")} />
        </mask>
        <filter
          id={`${id}-diffuse`}
          x="-25%"
          y="-30%"
          width="150%"
          height="160%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter
          id={`${id}-frost`}
          x="-15%"
          y="-20%"
          width="130%"
          height="140%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
        <filter
          id={`${id}-lip`}
          x="-10%"
          y="-20%"
          width="120%"
          height="140%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="0.65" />
        </filter>
      </defs>
      <g mask={url("sphere")}>
        <circle cx="120" cy="120" r="120" fill={url("volume")} />
        <g className="lumen-avatar-artwork-rear">
          <path
            d="M-22 92C24 16 108 5 176 40C214 59 235 81 264 83L259 170C172 119 84 82-22 145Z"
            fill={url("rear")}
            filter={url("diffuse")}
          />
          <path
            d="M-8 183C56 132 127 182 250 162L258 247H-10Z"
            fill="var(--avatar-artwork-soft)"
            opacity="0.6"
            filter={url("diffuse")}
          />
        </g>
        <g className="lumen-avatar-artwork-core">
          <path
            d="M-20 109C35 42 112 34 176 64C204 77 231 99 261 99L254 160C178 166 135 135 85 126C45 118 8 134-20 109Z"
            fill={url("core")}
            filter={url("frost")}
          />
          <path
            d="M9 83C70 28 141 32 210 80C169 53 123 49 83 58C49 65 30 74 9 83Z"
            fill={url("reflection")}
            filter={url("lip")}
          />
          <path
            d="M45 58C104 30 173 56 229 101C185 85 173 67 132 57C98 49 76 52 45 58Z"
            fill={url("reflection")}
            opacity="0.66"
            filter={url("frost")}
          />
        </g>
        <g className="lumen-avatar-artwork-front">
          <path
            d="M-16 127C32 97 76 102 117 119C159 138 198 151 257 145V258H-16Z"
            fill={url("veil")}
            filter={url("frost")}
          />
          <path
            d="M-8 123C37 100 76 102 117 119C166 140 204 150 248 146"
            fill="none"
            stroke="white"
            strokeOpacity="0.25"
            strokeWidth="0.7"
            filter={url("lip")}
          />
        </g>
        <circle cx="120" cy="120" r="120" fill={url("bloom")} />
      </g>
    </svg>
  );
}

export default AvatarArtwork;
