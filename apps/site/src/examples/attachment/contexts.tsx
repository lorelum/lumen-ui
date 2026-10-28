import landscape from "../../features/lumen/assets/tahoe-flow.svg";
import { useState } from "react";
import {
  Attachment,
  type AttachmentData,
  type AttachmentProps,
} from "@lorelum/lumen-ui/components/attachment";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Image } from "@lorelum/lumen-ui/components/image";

const initialFiles: { id: string; data: AttachmentData; variant: AttachmentProps["variant"] }[] = [
  {
    id: "cover",
    variant: "thumbnail",
    data: { name: "封面插画.svg", type: "image/svg+xml", previewUrl: landscape },
  },
  {
    id: "brief",
    variant: "card",
    data: { name: "项目简报.pdf", type: "application/pdf", size: 348160 },
  },
  { id: "notes", variant: "chip", data: { name: "讨论记录.eml", type: "message/rfc822" } },
];
export default function AttachmentContexts() {
  const [files, setFiles] = useState(initialFiles);
  const [editable, setEditable] = useState(true);
  const [preview, setPreview] = useState(false);
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="glass" color="default" onClick={() => setEditable(!editable)}>
          {editable ? "切换到消息展示" : "切换到输入区"}
        </Button>
        <Button
          size="sm"
          variant="flat"
          color="default"
          disabled={files.length === initialFiles.length}
          onClick={() => setFiles(initialFiles)}
        >
          恢复附件
        </Button>
      </div>
      <span className="text-xs text-muted-foreground">
        {editable ? "输入区 · 可以移除" : "消息 · 同一份文件数据"}
      </span>
      <div className="flex flex-wrap items-start gap-3">
        {files.map(({ id, data, variant }) => (
          <Attachment
            key={id}
            data={data}
            variant={variant}
            size={editable ? "sm" : "default"}
            onRemove={editable ? () => setFiles(files.filter((file) => file.id !== id)) : undefined}
            onOpen={data.type?.startsWith("image/") ? () => setPreview(true) : undefined}
          />
        ))}
      </div>
      {files.length === 0 && <p className="text-sm text-muted-foreground">附件已移除。</p>}
      <Image.Preview
        src={landscape}
        alt="蓝绿色湖面与山脊插画"
        open={preview}
        onOpenChange={setPreview}
      />
    </div>
  );
}
