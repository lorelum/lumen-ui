import { useState } from "react";
import { Attachment } from "@lorelum/lumen-ui/components/attachment";
import { Badge } from "@lorelum/lumen-ui/components/badge";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function AttachmentComposition() {
  const [included, setIncluded] = useState(true);
  return (
    <Attachment
      className="w-full max-w-md"
      data={{ name: "品牌规范.pdf", type: "application/pdf", size: 842000 }}
    >
      <Attachment.Preview />
      <Attachment.Details>
        <Attachment.Name />
        <Attachment.Meta />
        <div className="mt-1">
          <Badge size="sm" color={included ? "primary" : "default"}>
            {included ? "纳入上下文" : "仅展示"}
          </Badge>
        </div>
      </Attachment.Details>
      <Button
        size="xs"
        variant="flat"
        color="default"
        aria-pressed={included}
        onClick={() => setIncluded(!included)}
      >
        {included ? "排除" : "纳入"}
      </Button>
    </Attachment>
  );
}
