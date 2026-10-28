import { Attachment } from "@lorelum/lumen-ui/components/attachment";

export default function AttachmentSizes() {
  const data = { name: "产品路线图.pdf", type: "application/pdf", size: 126000 };
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Attachment data={data} />
      <Attachment data={data} size="sm" />
    </div>
  );
}
