import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Dropzone } from "@lorelum/lumen-ui/components/dropzone";

export default function DropzoneDisabled() {
  const [disabled, setDisabled] = useState(true);
  const [file, setFile] = useState<File>();
  return (
    <div className="w-full max-w-md space-y-3">
      <Dropzone disabled={disabled} onFilesSelect={([selected]) => setFile(selected)}>
        <Dropzone.Title>{disabled ? "文件选择已暂停" : "点击选择或拖入文件"}</Dropzone.Title>
        <Dropzone.Description>
          {disabled ? "启用后可继续选择" : "选择一个本地文件"}
        </Dropzone.Description>
      </Dropzone>
      <Button variant="glass" color="default" onClick={() => setDisabled((value) => !value)}>
        {disabled ? "启用选择" : "暂停选择"}
      </Button>
      {file && (
        <p className="text-sm text-muted-foreground" role="status">
          已选择：{file.name}
        </p>
      )}
    </div>
  );
}
