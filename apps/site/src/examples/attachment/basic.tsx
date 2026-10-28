import { Attachment } from "@lorelum/lumen-ui/components/attachment";

export default function AttachmentBasic() {
  return (
    <Attachment
      className="w-full max-w-sm"
      data={{ name: "设计说明.pdf", type: "application/pdf", size: 248320 }}
    />
  );
}
