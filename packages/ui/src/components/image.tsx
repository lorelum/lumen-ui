import {
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
} from "react";
import { ImageOff } from "lucide-react";
import { cn } from "cn";
import { useMaterial, type MaterialInput } from "../themes";
import { Skeleton } from "./skeleton";

export type ImageProps = Omit<ComponentProps<"img">, "alt" | "children"> & {
  alt: string;
  fit?: "cover" | "contain" | "fill" | "none" | "scale-down";
  aspectRatio?: CSSProperties["aspectRatio"];
  fallback?: ReactNode;
  loadingFallback?: ReactNode;
  material?: MaterialInput;
  containerProps?: ComponentProps<"div">;
};
type ImageState = { source: string; status: "loading" | "loaded" | "error" };

export function Image({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  fit = "cover",
  aspectRatio,
  fallback,
  loadingFallback,
  material,
  containerProps = {},
  className,
  style,
  ref,
  onLoad,
  onError,
  ...props
}: ImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  useImperativeHandle(ref, () => imageRef.current!, []);
  const source = JSON.stringify([src, srcSet, sizes]);
  const [state, setState] = useState<ImageState>({ source, status: "loading" });
  const status = !src && !srcSet ? "error" : state.source === source ? state.status : "loading";
  const surface = useMaterial(
    status === "loaded"
      ? undefined
      : (material ?? {
          preset: "panel",
          tint: "var(--card)",
          foreground: "var(--card-foreground)",
          edgeTintStrength: 0,
        }),
    { surface: "control", shadow: "sm", interactive: false },
  );
  const ratio =
    aspectRatio ?? (Number(width) > 0 && Number(height) > 0 ? `${width} / ${height}` : undefined);
  const { className: containerClassName, style: containerStyle, ...outerProps } = containerProps;

  useEffect(() => {
    const image = imageRef.current;
    // Cached images may finish before React attaches the load listener.
    if (image?.complete && (src || srcSet)) {
      setState({ source, status: image.naturalWidth > 0 ? "loaded" : "error" });
    }
  }, [source, src, srcSet]);

  return (
    <div
      {...surface}
      {...outerProps}
      data-slot="image"
      data-status={status}
      aria-busy={status === "loading" || undefined}
      className={cn(
        surface.className,
        "relative inline-block max-w-full overflow-hidden rounded-xl align-middle",
        status !== "loaded" && !ratio && !height && "min-h-24 min-w-24",
        containerClassName,
      )}
      style={{
        ...surface.style,
        width,
        height: ratio ? undefined : height,
        aspectRatio: ratio,
        ...containerStyle,
      }}
    >
      <img
        {...props}
        ref={imageRef}
        src={src || undefined}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        aria-hidden={status === "error" ? true : props["aria-hidden"]}
        data-slot="image-content"
        className={cn("block size-full", status !== "loaded" && "opacity-0", className)}
        style={{ objectFit: fit, ...style }}
        onLoad={(event) => {
          setState({ source, status: "loaded" });
          onLoad?.(event);
        }}
        onError={(event) => {
          setState({ source, status: "error" });
          onError?.(event);
        }}
      />
      {status === "loading" && (
        <div className="absolute inset-0" aria-hidden="true">
          {loadingFallback ?? <Skeleton className="size-full rounded-[inherit]" />}
        </div>
      )}
      {status === "error" && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          role={alt ? "img" : undefined}
          aria-label={alt ? `${alt}：图片加载失败` : undefined}
          aria-hidden={alt ? undefined : true}
        >
          {fallback === undefined ? <ImageOff aria-hidden="true" className="size-6" /> : fallback}
        </div>
      )}
    </div>
  );
}
