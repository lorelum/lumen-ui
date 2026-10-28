import { useState } from "react";
import { Dropzone } from "@lorelum/lumen-ui/components/dropzone";
import { Attachment } from "@lorelum/lumen-ui/components/attachment";

export default function DropzoneAttachments() {
  const [files, setFiles] = useState<{ id: string; file: File }[]>([]);
  return (
    <div className="w-full max-w-md space-y-3">
      <Dropzone
        multiple
        onFilesSelect={(selected) =>
          setFiles((previous) => [
            ...previous,
            ...selected.map((file) => ({ id: crypto.randomUUID(), file })),
          ])
        }
      >
        <Dropzone.Title>添加附件</Dropzone.Title>
        <Dropzone.Description>继续选择会追加到列表；文件仅保留在此页面</Dropzone.Description>
      </Dropzone>
      {files.map(({ id, file }) => (
        <Attachment
          key={id}
          data={file}
          onRemove={() => setFiles((previous) => previous.filter((item) => item.id !== id))}
        />
      ))}
    </div>
  );
}
