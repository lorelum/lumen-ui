import { useEffect, useState } from "react";
import { Attachment } from "@lorelum/lumen-ui/components/attachment";
export function AgentDraftAttachment({ file, onRemove }: { file: File; onRemove: () => void }) {
  const [previewUrl, setPreviewUrl] = useState<string>();
  useEffect(() => {
    if (!file.type.startsWith("image/")) {
      setPreviewUrl(undefined);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  return (
    <Attachment
      data={{ name: file.name, type: file.type, size: file.size, previewUrl }}
      variant={previewUrl ? "thumbnail" : "card"}
      size="sm"
      onRemove={onRemove}
    />
  );
}
