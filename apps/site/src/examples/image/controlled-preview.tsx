import { useState } from "react";
import landscape from "../../features/lumen/assets/tahoe-flow.svg";
import { Image } from "@lorelum/lumen-ui/components/image";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function ImageControlledPreview() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="glass" color="default" onClick={() => setOpen(true)}>
        查看图片
      </Button>
      <Image.Preview src={landscape} alt="湖面与山脊插画" open={open} onOpenChange={setOpen} />
    </>
  );
}
