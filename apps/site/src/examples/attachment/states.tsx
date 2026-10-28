import { useState } from "react";
import { Attachment, type AttachmentState } from "@lorelum/lumen-ui/components/attachment";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function AttachmentStates() {
  const [status, setStatus] = useState<AttachmentState>("uploading");
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Attachment
        data={{ name: "研究资料.zip", size: 48234496 }}
        status={status}
        progress={64}
        error="连接中断，请重新上传"
      />
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["ready", "待上传"],
            ["uploading", "上传中"],
            ["complete", "已上传"],
            ["error", "失败"],
          ] as const
        ).map(([value, label]) => (
          <Button
            key={value}
            size="xs"
            variant={status === value ? "glass" : "flat"}
            color="default"
            aria-pressed={status === value}
            onClick={() => setStatus(value)}
          >
            {label}
          </Button>
        ))}
      </div>
      <Attachment
        data={{ name: "视频片段.mp4", type: "video/mp4", size: 3240000 }}
        status="uploading"
      />
    </div>
  );
}
