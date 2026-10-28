import { useState } from "react";
import { Dropzone } from "@lorelum/lumen-ui/components/dropzone";

export default function DropzoneValidation() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <div className="w-full max-w-md space-y-3">
      <Dropzone
        multiple
        accept="image/png,image/jpeg,.png,.jpg,.jpeg"
        maxSize={2 * 1024 * 1024}
        maxFiles={3}
        onFilesSelect={setFiles}
      >
        <Dropzone.Title>选择参考图片</Dropzone.Title>
        <Dropzone.Description>PNG / JPG，每张不超过 2 MiB，每次最多 3 张</Dropzone.Description>
      </Dropzone>
      <p className="text-sm text-muted-foreground" role="status">
        {files.length
          ? `通过校验：${files.map((file) => file.name).join("、")}`
          : "可拖入其他类型或超出大小的文件查看错误。"}
      </p>
    </div>
  );
}
