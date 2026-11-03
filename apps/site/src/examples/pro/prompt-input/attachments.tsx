import { useRef, useState } from "react";
import { Paperclip } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Attachment } from "@lorelum/lumen-ui/components/attachment";
import { PromptInput } from "@lorelum/lumen-ui/pro/prompt-input";

export default function PromptInputAttachments() {
  const input = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState("");
  return (
    <div className="w-full max-w-xl space-y-3">
      <PromptInput
        onSubmit={() => {
          if (!draft.trim() && !files.length) return;
          setSent(
            `已提交本地演示：${draft.trim()}${files.length ? `，${files.length} 个附件` : ""}`,
          );
          setFiles([]);
          setDraft("");
        }}
      >
        {files.length > 0 && (
          <div className="relative z-1 flex flex-wrap gap-2 px-4 pt-3">
            {files.map((file, index) => (
              <Attachment
                key={`${file.name}-${index}`}
                variant="chip"
                data={{ name: file.name, type: file.type, size: file.size }}
                onRemove={() => setFiles(files.filter((_, i) => i !== index))}
              >
                <Attachment.Name />
                <Attachment.Remove />
              </Attachment>
            ))}
          </div>
        )}
        <PromptInput.Textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="附上需要整理的资料…"
        />
        <PromptInput.Footer>
          <PromptInput.Tools>
            <input
              ref={input}
              className="hidden"
              type="file"
              multiple
              aria-label="选择附件"
              onChange={(event) => {
                setFiles([...files, ...Array.from(event.target.files ?? [])]);
                event.target.value = "";
              }}
            />
            <Button
              variant="flat"
              size="icon-sm"
              aria-label="添加附件"
              onClick={() => input.current?.click()}
            >
              <Paperclip />
            </Button>
          </PromptInput.Tools>
          <PromptInput.Actions>
            <PromptInput.Submit disabled={!draft.trim() && !files.length} />
          </PromptInput.Actions>
        </PromptInput.Footer>
      </PromptInput>
      <p role="status" className="text-sm text-muted-foreground">
        {sent || "文件保留在浏览器内存；这个示例不上传文件。"}
      </p>
    </div>
  );
}
