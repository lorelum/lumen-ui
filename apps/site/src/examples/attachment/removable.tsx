import { useState } from "react";
import { Attachment } from "@lorelum/lumen-ui/components/attachment";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function AttachmentRemovable() {
  const [visible, setVisible] = useState(true);
  return (
    <div className="w-full max-w-sm">
      {visible ? (
        <Attachment
          data={{ name: "会议记录.txt", type: "text/plain", size: 2048 }}
          onRemove={() => setVisible(false)}
        />
      ) : (
        <Button variant="glass" color="default" onClick={() => setVisible(true)}>
          恢复附件
        </Button>
      )}
    </div>
  );
}
