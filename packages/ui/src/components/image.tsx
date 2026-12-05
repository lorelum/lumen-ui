import { useSurfaceMaterial } from "./shared/use-surface-material";
import {
  useEffect,
  useCallback,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
} from "react";
import { ImageOff } from "lucide-react";
import { cn } from "cn";
import { type MaterialInput } from "../themes";
import { Skeleton } from "./skeleton";
import { imageRequest, imageResult, type ImageLoadState, type ImageStatus } from "./image/loading";
import { ImagePreview } from "./image/preview";
export type { ImageStatus } from "./image/loading";
export type { ImagePreviewProps } from "./image/preview";

export type ImageProps = Omit<ComponentProps<"img">, "alt" | "children"> & {
  alt: string;
  fit?: "cover" | "contain" | "fill" | "none" | "scale-down";
  objectPosition?: CSSProperties["objectPosition"];
  aspectRatio?: CSSProperties["aspectRatio"];
  radius?: "none" | "sm" | "md" | "lg" | "xl" | "full";
  fallbackSrc?: string;
  fallback?: ReactNode;
  loadingFallback?: ReactNode;
  material?: MaterialInput;
  disableAnimation?: boolean;
  onStatusChange?: (status: ImageStatus) => void;
  containerProps?: ComponentProps<"div">;
};
const radiusClasses = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  full: "rounded-full",
};

function ImageRoot({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  fit = "cover",
  objectPosition,
  aspectRatio,
  radius = "xl",
  fallbackSrc,
  fallback,
  loadingFallback,
  material,
  disableAnimation = false,
  onStatusChange,
  containerProps = {},
  className,
  style,
  ref,
  onLoad,
  onError,
  ...props
}: ImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const mergedRef = useCallback(
    (image: HTMLImageElement | null) => {
      imageRef.current = image;
      const cleanup = typeof ref === "function" ? ref(image) : undefined;
      if (ref && typeof ref !== "function") ref.current = image;
      return () => {
        imageRef.current = null;
        if (typeof cleanup === "function") cleanup();
        else if (typeof ref === "function") ref(null);
        else if (ref) ref.current = null;
      };
    },
    [ref],
  );
  const [state, setState] = useState<ImageLoadState>();
  const request = imageRequest({ src, srcSet, sizes, fallbackSrc }, state);
  const { source, usingFallback, displayedSrc, canFallback, status } = request;
  const lastNotification = useRef("");
  useEffect(() => {
    const notification = `${source}:${status}`;
    if (lastNotification.current === notification) return;
    lastNotification.current = notification;
    onStatusChange?.(status);
  }, [source, status, onStatusChange]);
  const surface = useSurfaceMaterial(
    status === "loaded"
      ? undefined
      : (material ?? {
          preset: "panel",
          tint: "var(--card)",
          transmission: 0,
          blur: 0,
          foreground: "var(--card-foreground)",
          edgeTintStrength: 0,
        }),
    { shadow: "sm", interactive: false },
  );
  const ratio =
    aspectRatio ?? (Number(width) > 0 && Number(height) > 0 ? `${width} / ${height}` : undefined);
  const { className: containerClassName, style: containerStyle, ...outerProps } = containerProps;

  useEffect(() => {
    const image = imageRef.current;
    // Cached images may finish before React attaches the load listener.
    if (image?.complete && (displayedSrc || srcSet)) {
      setState(imageResult(request, image.naturalWidth > 0));
    }
  }, [source, displayedSrc, srcSet, usingFallback, canFallback]);

  return (
    <div
      {...surface}
      {...outerProps}
      data-slot="image"
      data-status={status}
      aria-busy={status === "loading" || undefined}
      className={cn(
        surface.className,
        "relative inline-block max-w-full overflow-hidden align-middle",
        radiusClasses[radius],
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
        ref={mergedRef}
        src={displayedSrc || undefined}
        srcSet={request.srcSet}
        sizes={request.sizes}
        alt={alt}
        width={width}
        height={height}
        aria-hidden={status !== "loaded" ? true : props["aria-hidden"]}
        data-slot="image-content"
        className={cn(
          "block size-full",
          status === "loaded" &&
            !disableAnimation &&
            "motion-safe:transition-opacity motion-safe:duration-200",
          status !== "loaded" && "opacity-0",
          className,
        )}
        style={{
          objectFit: fit,
          objectPosition,
          ...style,
          // Opacity alone can fade out the browser's broken-image icon and alt text.
          visibility: status === "loaded" ? style?.visibility : "hidden",
        }}
        onLoad={(event) => {
          setState(imageResult(request, true));
          onLoad?.(event);
        }}
        onError={(event) => {
          setState(imageResult(request, false));
          onError?.(event);
        }}
      />
      {status === "loading" && (
        <div
          className="absolute inset-0"
          role={alt ? "img" : undefined}
          aria-label={alt ? `${alt}：图片加载中` : undefined}
          aria-hidden={alt ? undefined : true}
        >
          {loadingFallback === undefined ? (
            <Skeleton animate={!disableAnimation} className="size-full rounded-[inherit]" />
          ) : (
            loadingFallback
          )}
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
export const Image = Object.assign(ImageRoot, { Preview: ImagePreview });
