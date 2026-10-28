export type ImageStatus = "loading" | "loaded" | "error";
export type ImageLoadState = { source: string; status: ImageStatus; fallback: boolean };
type ImageSource = { src?: string; srcSet?: string; sizes?: string; fallbackSrc?: string };

export function imageRequest(input: ImageSource, state?: ImageLoadState) {
  const { src, srcSet, sizes, fallbackSrc } = input;
  const source = JSON.stringify([src, srcSet, sizes, fallbackSrc]);
  const usingFallback = Boolean(
    fallbackSrc && ((!src && !srcSet) || (state?.source === source && state.fallback)),
  );
  const displayedSrc = usingFallback ? fallbackSrc : src;
  return {
    source,
    usingFallback,
    displayedSrc,
    srcSet: usingFallback ? undefined : srcSet,
    sizes: usingFallback ? undefined : sizes,
    canFallback: Boolean(!usingFallback && fallbackSrc && fallbackSrc !== src),
    status: (!displayedSrc && !srcSet
      ? "error"
      : state?.source === source
        ? state.status
        : "loading") as ImageStatus,
  };
}

export function imageResult(
  request: ReturnType<typeof imageRequest>,
  loaded: boolean,
): ImageLoadState {
  return {
    source: request.source,
    status: loaded ? "loaded" : request.canFallback ? "loading" : "error",
    fallback: request.usingFallback || (!loaded && request.canFallback),
  };
}
