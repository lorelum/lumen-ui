import { useRef, useState } from "react";
import landscape from "../../features/lumen/assets/tahoe-flow.svg";
import { Image, type ImageStatus } from "@lorelum/lumen-ui/components/image";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Spinner } from "@lorelum/lumen-ui/components/spinner";

export default function ImageEvents() {
  const imageRef = useRef<HTMLImageElement>(null);
  const [broken, setBroken] = useState(false);
  const [status, setStatus] = useState<ImageStatus>("loading");
  const [dimensions, setDimensions] = useState("");
  const [lastEvent, setLastEvent] = useState("—");
  return (
    <div className="flex max-w-sm flex-col items-center gap-3">
      <Image
        ref={imageRef}
        src={broken ? "data:image/png;base64,broken" : landscape}
        alt="加载状态示例"
        width={320}
        height={240}
        loadingFallback={
          <div className="flex size-full items-center justify-center">
            <Spinner label={null} />
          </div>
        }
        onStatusChange={setStatus}
        onLoad={() => setLastEvent("load")}
        onError={() => {
          setLastEvent("error");
          setDimensions("");
        }}
      />
      <p className="text-sm text-muted-foreground" role="status">
        {status === "loading" ? "加载中" : status === "error" ? "加载失败" : "已加载"}
        {` · 原生事件 ${lastEvent}`}
        {dimensions && ` · ${dimensions}`}
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <Button size="sm" variant="glass" color="default" onClick={() => setBroken(!broken)}>
          {broken ? "恢复图片" : "切换失败图片"}
        </Button>
        <Button
          size="sm"
          variant="flat"
          color="default"
          disabled={status !== "loaded"}
          onClick={() => {
            const image = imageRef.current;
            if (image) setDimensions(`${image.naturalWidth} × ${image.naturalHeight}`);
          }}
        >
          读取原生尺寸
        </Button>
      </div>
    </div>
  );
}
