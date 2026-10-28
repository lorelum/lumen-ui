import landscape from "../../features/lumen/assets/tahoe-flow.svg";
import { useState } from "react";
import { Attachment } from "@lorelum/lumen-ui/components/attachment";
import { Image } from "@lorelum/lumen-ui/components/image";

export default function AttachmentPreview() {
  const [open, setOpen] = useState(false);
  const data = {
    name: "湖面插画.svg",
    type: "image/svg+xml",
    previewUrl: landscape,
  };
  return (
    <>
      <Attachment className="w-full max-w-sm" data={data} onOpen={() => setOpen(true)}>
        <Attachment.Preview />
        <Attachment.Details>
          <Attachment.Name />
          <Attachment.Meta />
        </Attachment.Details>
      </Attachment>
      <Image.Preview src={data.previewUrl} alt="湖面插画" open={open} onOpenChange={setOpen} />
    </>
  );
}
