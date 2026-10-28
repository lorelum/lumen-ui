import { useId, useRef } from "react";
import { Citation } from "@lorelum/lumen-ui/components/citation";

export default function CitationTargets() {
  const targetId = useId();
  const targetRef = useRef<HTMLParagraphElement>(null);
  return (
    <div className="flex max-w-md flex-col gap-6 text-sm leading-7">
      <p>
        已经显示在页面中的依据，可以直接定位。
        <Citation.Link
          index={2}
          href={`#${targetId}`}
          aria-label="引用 2：定位到研究摘录"
          onClick={(event) => {
            event.preventDefault();
            targetRef.current?.focus({ preventScroll: true });
            targetRef.current?.scrollIntoView({ block: "nearest" });
          }}
        />
      </p>
      <p
        id={targetId}
        ref={targetRef}
        tabIndex={-1}
        className="rounded-md p-2 outline-none focus:ring-2 focus:ring-ring/40"
      >
        <strong>[2] 研究摘录：</strong>让引用紧邻结论，有助于读者核对证据与论述的对应关系。
      </p>
    </div>
  );
}
