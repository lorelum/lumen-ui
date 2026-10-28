import landscape from "../../features/lumen/assets/tahoe-flow.svg";
import { useState } from "react";
import { Attachment } from "@lorelum/lumen-ui/components/attachment";
import { Image } from "@lorelum/lumen-ui/components/image";
import { Dialog } from "@lorelum/lumen-ui/components/dialog";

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
      <Dialog open={open} onOpenChange={setOpen}>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>{data.name}</Dialog.Title>
            <Dialog.Description>附件原图预览</Dialog.Description>
          </Dialog.Header>
          <Dialog.Body>
            <Image
              src={data.previewUrl}
              alt="湖面插画"
              fit="contain"
              containerProps={{ className: "aspect-video w-full" }}
            />
          </Dialog.Body>
        </Dialog.Content>
      </Dialog>
    </>
  );
}
