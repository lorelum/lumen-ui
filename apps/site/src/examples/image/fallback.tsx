import landscape from "../../features/lumen/assets/tahoe-flow.svg";
import { useState } from "react";
import { Image } from "@lorelum/lumen-ui/components/image";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function ImageFallback() {
  const [broken, setBroken] = useState(true);
  const src = broken ? "data:image/png;base64,broken" : landscape;
  return (
    <div className="w-full max-w-3xl space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <Image src={src} alt="默认占位示例" width={280} height={200} />
        <Image
          src={src}
          alt="自定义占位示例"
          width={280}
          height={200}
          fallback={<span className="px-4 text-center text-sm">暂时无法显示图片</span>}
        />
        <Image src={src} fallbackSrc={landscape} alt="备用图片示例" width={280} height={200} />
      </div>
      <Button variant="glass" color="default" onClick={() => setBroken((value) => !value)}>
        {broken ? "换成可用图片" : "查看失败占位"}
      </Button>
    </div>
  );
}
