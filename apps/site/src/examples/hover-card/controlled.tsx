import { useState } from "react";
import { HoverCard } from "@lorelum/lumen-ui/components/hover-card";

export default function HoverCardControlled() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col items-center gap-4">
      <HoverCard open={open} onOpenChange={setOpen}>
        <HoverCard.Trigger
          href="#"
          onClick={(event) => event.preventDefault()}
          className="underline underline-offset-4"
        >
          悬停阅读团队简介
        </HoverCard.Trigger>
        <HoverCard.Content>
          <strong>Lumen 设计团队</strong>
          <p>展开状态由调用方管理，悬停与键盘交互仍由组件处理。</p>
        </HoverCard.Content>
      </HoverCard>
      <span role="status" className="text-sm">
        {open ? "正在预览" : "预览已收起"}
      </span>
    </div>
  );
}
