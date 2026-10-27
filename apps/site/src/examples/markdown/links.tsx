import { useState } from "react";
import { Markdown } from "@lorelum/lumen-ui/components/markdown";

export default function MarkdownLinks() {
  const [selected, setSelected] = useState("尚未选择来源");
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <Markdown
        onLinkClick={(href, event) => {
          event.preventDefault();
          setSelected(href === "#source-1" ? "已选择：设计说明" : "已选择：验证记录");
        }}
      >
        {"查看 [设计说明](#source-1) 或 [验证记录](#source-2)。"}
      </Markdown>
      <p role="status" className="text-sm">
        {selected}
      </p>
    </div>
  );
}
