import { useId, useLayoutEffect, useRef, useState } from "react";

export const popupArrowClassName =
  "pointer-events-none h-1.5 w-3 data-[side=top]:-bottom-1.5 data-[side=bottom]:-top-1.5 data-[side=bottom]:rotate-180 data-[side=left]:-right-[9px] data-[side=left]:-rotate-90 data-[side=right]:-left-[9px] data-[side=right]:rotate-90";

const extension = 6;

/** 箭头与圆角矩形使用一条闭合路径，连接处没有内部边缘。 */
function outline(width: number, height: number, radius: number, side: string, center: number) {
  const x = extension;
  const y = extension;
  const right = x + width;
  const bottom = y + height;
  const r = Math.min(radius, width / 2, height / 2);
  const length = side === "top" || side === "bottom" ? width : height;
  const margin = Math.min(r + extension, length / 2);
  const a = Math.max(margin, Math.min(center, length - margin)) + extension;
  const top =
    side === "bottom"
      ? `H${a - 6} L${a - 1} ${y - 5} Q${a} ${y - 6} ${a + 1} ${y - 5} L${a + 6} ${y}`
      : "";
  const end =
    side === "left"
      ? `V${a - 6} L${right + 5} ${a - 1} Q${right + 6} ${a} ${right + 5} ${a + 1} L${right} ${a + 6}`
      : "";
  const lower =
    side === "top"
      ? `H${a + 6} L${a + 1} ${bottom + 5} Q${a} ${bottom + 6} ${a - 1} ${bottom + 5} L${a - 6} ${bottom}`
      : "";
  const start =
    side === "right"
      ? `V${a + 6} L${x - 5} ${a + 1} Q${x - 6} ${a} ${x - 5} ${a - 1} L${x} ${a - 6}`
      : "";
  return `M${x + r} ${y} ${top} H${right - r} Q${right} ${y} ${right} ${y + r} ${end} V${bottom - r} Q${right} ${bottom} ${right - r} ${bottom} ${lower} H${x + r} Q${x} ${bottom} ${x} ${bottom - r} ${start} V${y + r} Q${x} ${y} ${x + r} ${y} Z`;
}

export function PopupSurface() {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId().replace(/:/g, "");
  const [geometry, setGeometry] = useState({ path: "", width: 0, height: 0 });

  useLayoutEffect(() => {
    const host = ref.current?.parentElement;
    const arrow = host?.querySelector<HTMLElement>("[data-popup-arrow]");
    if (!host || !arrow) return;
    const update = () => {
      const side = arrow.dataset.side ?? "top";
      const horizontal = side === "top" || side === "bottom";
      const width = host.offsetWidth;
      const height = host.offsetHeight;
      const center = horizontal
        ? arrow.offsetLeft + arrow.offsetWidth / 2
        : arrow.offsetTop + arrow.offsetHeight / 2;
      const radius = parseFloat(getComputedStyle(host).borderTopLeftRadius) || 0;
      const path = outline(width, height, radius, side, center);
      setGeometry((current) =>
        current.path === path
          ? current
          : { path, width: width + extension * 2, height: height + extension * 2 },
      );
    };
    update();
    const resize = new ResizeObserver(update);
    resize.observe(host);
    const mutation = new MutationObserver(update);
    mutation.observe(arrow, { attributes: true, attributeFilter: ["style", "data-side"] });
    return () => {
      resize.disconnect();
      mutation.disconnect();
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute -inset-1.5 -z-10">
      {geometry.path && (
        <>
          <div
            className="lumen-material absolute inset-0"
            data-material-shape="fill"
            data-material-surface="control"
            style={{ clipPath: `path("${geometry.path}")` }}
          />
          <svg
            width={geometry.width}
            height={geometry.height}
            className="absolute inset-0 overflow-visible"
          >
            <defs>
              <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="var(--lumen-edge-reflection-color)" stopOpacity="0.12" />
                <stop
                  offset="0.3"
                  stopColor="var(--lumen-edge-reflection-color)"
                  stopOpacity="0.72"
                />
                <stop
                  offset="0.66"
                  stopColor="var(--lumen-edge-reflection-color)"
                  stopOpacity="0.08"
                />
                <stop
                  offset="0.87"
                  stopColor="var(--lumen-edge-reflection-color)"
                  stopOpacity="0.3"
                />
                <stop
                  offset="1"
                  stopColor="var(--lumen-edge-reflection-color)"
                  stopOpacity="0.08"
                />
              </linearGradient>
              <clipPath id={`${id}-clip`}>
                <path d={geometry.path} />
              </clipPath>
            </defs>
            <path
              d={geometry.path}
              fill="none"
              stroke="var(--lumen-edge-contour-color)"
              strokeWidth="var(--lumen-edge-width)"
            />
            <path
              d={geometry.path}
              fill="none"
              stroke={`url(#${id}-edge)`}
              strokeWidth="2"
              clipPath={`url(#${id}-clip)`}
              style={{
                opacity: "calc(var(--lumen-highlight) * var(--lumen-edge-definition))",
                filter: "blur(calc(var(--lumen-edge-softness) * 0.15))",
              }}
            />
          </svg>
        </>
      )}
    </div>
  );
}
