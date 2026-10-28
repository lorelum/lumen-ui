import { useMemo, useState, type ReactNode } from "react";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cn } from "cn";
import Lightbox, { useController } from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import { ImageOffIcon, XIcon, ZoomInIcon, ZoomOutIcon } from "lucide-react";
import { useLumenTheme } from "../../themes";
import { Button } from "../button";
import "yet-another-react-lightbox/styles.css";
import styles from "./preview.module.css";

export type ImagePreviewProps = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
  disabled?: boolean;
  portalContainer?: HTMLElement;
  triggerProps?: Omit<ButtonPrimitive.Props, "children">;
};

function PreviewClose() {
  const { close } = useController();
  return (
    <Button
      variant="glass"
      color="default"
      size="icon-sm"
      aria-label="关闭图片预览"
      onClick={close}
    >
      <XIcon aria-hidden="true" />
    </Button>
  );
}

export function ImagePreview({
  src,
  alt,
  width,
  height,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  children,
  disabled = false,
  portalContainer,
  triggerProps = {},
}: ImagePreviewProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const { portalContainer: themePortal } = useLumenTheme();
  const open = controlledOpen ?? internalOpen;
  const changeOpen = (next: boolean) => {
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };
  const slides = useMemo(() => [{ src, alt, width, height }], [src, alt, width, height]);
  const { className, onClick, ...buttonProps } = triggerProps;
  const triggerClass =
    "inline-flex max-w-full cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default";
  return (
    <>
      {children != null && (
        <ButtonPrimitive
          aria-label={`放大${alt ? `：${alt}` : "图片"}`}
          aria-haspopup="dialog"
          aria-expanded={open}
          {...buttonProps}
          disabled={disabled || !src || buttonProps.disabled}
          className={
            typeof className === "function"
              ? (state) => cn(triggerClass, className(state))
              : cn(triggerClass, className)
          }
          onClick={(event) => {
            onClick?.(event);
            if (!event.defaultPrevented) changeOpen(true);
          }}
        >
          {children}
        </ButtonPrimitive>
      )}
      <Lightbox
        open={open && Boolean(src)}
        close={() => changeOpen(false)}
        slides={slides}
        plugins={[Zoom]}
        zoom={{ maxZoomPixelRatio: 2, scrollToZoom: true }}
        className={styles.preview}
        portal={{ root: portalContainer ?? themePortal }}
        carousel={{ finite: true, preload: 0 }}
        controller={{ closeOnBackdropClick: true, aria: true, disableSwipeNavigation: true }}
        labels={{
          Lightbox: alt ? `图片预览：${alt}` : "图片预览",
          Close: "关闭",
          "Zoom in": "放大",
          "Zoom out": "缩小",
        }}
        render={{
          buttonPrev: () => null,
          buttonNext: () => null,
          buttonClose: () => <PreviewClose />,
          buttonZoom: ({ zoom, disabled: zoomDisabled, zoomIn, zoomOut }) => (
            <Button
              variant="glass"
              color="default"
              size="icon-sm"
              disabled={zoomDisabled}
              aria-label={zoom > 1 ? "缩小图片" : "放大图片"}
              onClick={() => (zoom > 1 ? zoomOut() : zoomIn())}
            >
              {zoom > 1 ? <ZoomOutIcon aria-hidden="true" /> : <ZoomInIcon aria-hidden="true" />}
            </Button>
          ),
          iconError: () => (
            <ImageOffIcon aria-label="图片加载失败" className="size-8 text-muted-foreground" />
          ),
        }}
      />
    </>
  );
}
