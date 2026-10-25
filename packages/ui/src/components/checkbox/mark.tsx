import { useState } from "react";

export function CheckboxMark({
  indeterminate,
  selected,
}: {
  indeterminate: boolean;
  selected: boolean;
}) {
  // 取消半选时保留横线，沿原图形擦除，不突然切换成勾号。
  const [mixed, setMixed] = useState(indeterminate);
  if (selected && mixed !== indeterminate) setMixed(indeterminate);
  return (
    <svg
      data-slot="checkbox-mark"
      data-mark={mixed ? "mixed" : "check"}
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-3.5"
    >
      <path
        d={mixed ? "M5 12h14" : "M4.5 12.5 9.5 17.5 20 6.5"}
        pathLength={1}
        strokeDasharray="1 2"
        strokeDashoffset={1}
      />
    </svg>
  );
}
