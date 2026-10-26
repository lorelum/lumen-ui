import { useRef } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Dialog } from "@lorelum/lumen-ui/components/dialog";

function ScrollDialog({ behavior, label }: { behavior: "inside" | "outside"; label: string }) {
  const popupRef = useRef<HTMLDivElement>(null);

  return (
    <Dialog>
      <Dialog.Trigger render={<Button variant="glass" color="default" />}>{label}</Dialog.Trigger>
      <Dialog.Content ref={popupRef} initialFocus={popupRef} scrollBehavior={behavior}>
        <Dialog.Header>
          <Dialog.Title>{label} scrolling</Dialog.Title>
          <Dialog.Description>
            {behavior === "inside"
              ? "正文独立滚动，标题和操作区保持可见。"
              : "整个弹窗随弹层视口滚动。"}
          </Dialog.Description>
        </Dialog.Header>
        <Dialog.Body>
          <ol className="m-0 flex list-none flex-col gap-6 p-0">
            {Array.from({ length: 24 }, (_, index) => (
              <li key={index} className="flex flex-col gap-2">
                <h3 className="m-0 font-medium">第 {index + 1} 节</h3>
                <p className="m-0">
                  这是用于演示滚动的长内容。请向下滚动，观察标题、正文和底部操作的位置： Inside
                  只滚动正文，Outside 会带着整个弹窗移动。最后一节位于第 24 节。
                </p>
              </li>
            ))}
          </ol>
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.Close render={<Button variant="glass" color="default" />}>Close</Dialog.Close>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  );
}

export default function DialogScroll() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <ScrollDialog behavior="inside" label="Inside" />
      <ScrollDialog behavior="outside" label="Outside" />
    </div>
  );
}
