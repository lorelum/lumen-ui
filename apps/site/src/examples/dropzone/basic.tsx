import { useState } from "react";
import { Dropzone } from "@lorelum/lumen-ui/components/dropzone";

export default function DropzoneBasic() {
  const [file, setFile] = useState<File>();
  return (
    <div className="w-full max-w-md space-y-3">
      <Dropzone onFilesSelect={([selected]) => setFile(selected)} />
      <p className="text-sm text-muted-foreground" role="status">
        {file ? `已选择：${file.name}` : "尚未选择文件"}
      </p>
    </div>
  );
}
