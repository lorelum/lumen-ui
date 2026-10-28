import landscape from "../../features/lumen/assets/tahoe-flow.svg";
import { Attachment } from "@lorelum/lumen-ui/components/attachment";

export default function AttachmentVariants() {
  return (
    <div className="flex w-full max-w-md flex-col items-start gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-xs text-muted-foreground">Thumbnail</span>
        <Attachment
          variant="thumbnail"
          data={{
            name: "封面插画.svg",
            type: "image/svg+xml",
            previewUrl: landscape,
          }}
        />
      </div>
      <div className="flex w-full flex-col gap-2">
        <span className="text-xs text-muted-foreground">Card</span>
        <Attachment data={{ name: "产品设计规范.pdf", type: "application/pdf", size: 1048576 }} />
      </div>
      <div className="flex max-w-full flex-col gap-2">
        <span className="text-xs text-muted-foreground">Chip</span>
        <Attachment
          variant="chip"
          data={{ name: "项目讨论.eml", type: "message/rfc822", size: 2048 }}
        />
      </div>
    </div>
  );
}
