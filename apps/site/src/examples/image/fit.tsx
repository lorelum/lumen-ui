import landscape from "../../features/lumen/assets/tahoe-flow.svg";
import { Image } from "@lorelum/lumen-ui/components/image";

export default function ImageFit() {
  return (
    <div className="grid w-full max-w-xl gap-5 sm:grid-cols-2">
      {(["cover", "contain"] as const).map((fit) => (
        <figure key={fit} className="min-w-0 space-y-2">
          <Image src={landscape} alt="湖面插画" width={320} height={240} fit={fit} />
          <figcaption className="text-sm text-muted-foreground">
            {fit === "cover" ? "Cover · 填满并裁切" : "Contain · 保留完整图片"}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
