import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Citation } from "@lorelum/lumen-ui/components/citation";

export default function CitationControlled() {
  const [open, setOpen] = useState(false);
  const [excerpt, setExcerpt] = useState(false);
  return (
    <div className="flex max-w-md flex-col gap-4 text-sm leading-7">
      <p>
        阅读原文片段可以了解结论的适用条件。
        <Citation open={open} onOpenChange={setOpen}>
          <Citation.Trigger index={3} />
          <Citation.Content>
            <Citation.Title>可访问性检查记录</Citation.Title>
            <Citation.Description>
              键盘操作应提供可辨认的焦点，并支持返回触发位置。
            </Citation.Description>
            <Button
              variant="flat"
              color="default"
              size="sm"
              onClick={() => {
                setExcerpt(true);
                setOpen(false);
              }}
            >
              显示原文片段
            </Button>
            <Citation.Close render={<Button variant="clear" color="default" size="sm" />}>
              关闭预览
            </Citation.Close>
          </Citation.Content>
        </Citation>
      </p>
      <p aria-live="polite">
        {excerpt
          ? "原文：关闭浮层后，焦点应回到触发入口，方便继续阅读与操作。"
          : "选择预览中的操作，在这里阅读原文。"}
      </p>
    </div>
  );
}
