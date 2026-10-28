import landscape from "../../features/lumen/assets/tahoe-flow.svg";
import { Image } from "@lorelum/lumen-ui/components/image";

export default function ImageResponsive() {
  return (
    <Image
      src={landscape}
      srcSet={`${landscape} 1280w`}
      sizes="(max-width: 640px) 100vw, 560px"
      alt="响应式湖面插画"
      width={560}
      height={315}
      loading="lazy"
      decoding="async"
      containerProps={{ className: "w-full max-w-xl" }}
    />
  );
}
