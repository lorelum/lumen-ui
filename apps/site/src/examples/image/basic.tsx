import landscape from "../../features/lumen/assets/tahoe-flow.svg";
import { Image } from "@lorelum/lumen-ui/components/image";

export default function ImageBasic() {
  return <Image src={landscape} alt="蓝绿色湖面与山脊插画" width={320} height={240} />;
}
