import { Attachment } from "@lorelum/lumen-ui/components/attachment";

export default function AttachmentMaterials() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Attachment data={{ name: "Glass · 设计说明.pdf", size: 248320 }} />
      <Attachment material="clear" data={{ name: "Clear · 会议记录.txt", size: 2048 }} />
      <Attachment color="primary" data={{ name: "Primary · 重点资料.pdf", size: 248320 }} />
    </div>
  );
}
