import { useEffect, useRef, useState } from "react";
import { Attachment } from "@lorelum/lumen-ui/components/attachment";
import { Button } from "@lorelum/lumen-ui/components/button";
import { PromptInput } from "@lorelum/lumen-ui/pro/prompt-input";

type DraftFile = { id: string; file: File; previewUrl?: string; failed: boolean };
export default function PromptInputAttachments() {
  const [draft, setDraft] = useState("");
  const [files, setFiles] = useState<DraftFile[]>([]);
  const [result, setResult] = useState("");
  const urls = useRef(new Set<string>());
  useEffect(
    () => () => {
      for (const url of urls.current) URL.revokeObjectURL(url);
    },
    [],
  );
  const release = (file: DraftFile) => {
    if (file.previewUrl) {
      URL.revokeObjectURL(file.previewUrl);
      urls.current.delete(file.previewUrl);
    }
  };
  return (
    <div className="w-full max-w-xl space-y-3">
      <PromptInput
        submitDisabled={(!draft.trim() && !files.length) || files.some((file) => file.failed)}
        onFilesSelect={(selected) => {
          const next = selected.map((file) => {
            const previewUrl = file.type.startsWith("image/")
              ? URL.createObjectURL(file)
              : undefined;
            if (previewUrl) urls.current.add(previewUrl);
            return { id: crypto.randomUUID(), file, previewUrl, failed: false };
          });
          setFiles((previous) => [...previous, ...next]);
        }}
        onSubmit={() => {
          setResult(
            `已接受：${draft || "附件任务"}${files.length ? `（${files.map((item) => item.file.name).join("、")}）` : ""}`,
          );
          files.forEach(release);
          setFiles([]);
          setDraft("");
        }}
      >
        {files.length > 0 && (
          <PromptInput.Attachments>
            {files.map((item) => (
              <Attachment
                key={item.id}
                data={{
                  name: item.file.name,
                  type: item.file.type,
                  size: item.file.size,
                  previewUrl: item.previewUrl,
                }}
                variant={item.previewUrl ? "thumbnail" : "chip"}
                size="sm"
                status={item.failed ? "error" : "ready"}
                error="示例准备失败，请重试或移除"
                onRemove={() => {
                  release(item);
                  setFiles((previous) => previous.filter((file) => file.id !== item.id));
                }}
              />
            ))}
          </PromptInput.Attachments>
        )}
        <PromptInput.Textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="添加图片或文件，也可粘贴、拖入…"
        />
        <PromptInput.Footer>
          <PromptInput.Tools>
            <PromptInput.Attach />
            {files.length > 0 && (
              <Button
                variant="clear"
                color="default"
                size="sm"
                onClick={() =>
                  setFiles((previous) =>
                    previous.map((file, index) =>
                      index === 0 ? { ...file, failed: !file.failed } : file,
                    ),
                  )
                }
              >
                {files[0].failed ? "重试首个附件" : "模拟准备失败"}
              </Button>
            )}
          </PromptInput.Tools>
          <PromptInput.Actions>
            <PromptInput.Submit />
          </PromptInput.Actions>
        </PromptInput.Footer>
      </PromptInput>
      <p role="status" className="text-sm text-muted-foreground">
        {result || "文件仅保存在浏览器；此示例不上传。"}
      </p>
    </div>
  );
}
