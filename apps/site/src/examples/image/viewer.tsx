import landscape from "../../features/lumen/assets/tahoe-flow.svg";
import { Image } from "@lorelum/lumen-ui/components/image";

export default function ImageViewer() {
  return (
    <Image.Preview src={landscape} alt="湖面与山脊插画" width={1280} height={720}>
      <Image src={landscape} alt="湖面与山脊插画缩略图" width={320} height={240} />
    </Image.Preview>
  );
}
