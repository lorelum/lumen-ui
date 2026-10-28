import { Toggle } from "@lorelum/lumen-ui";
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";

export default function Example() {
  return (
    <Toggle.Group defaultValue={["left"]} aria-label="段落对齐">
      <Toggle value="left" size="icon" aria-label="左对齐">
        <AlignLeft />
      </Toggle>
      <Toggle value="center" size="icon" aria-label="居中">
        <AlignCenter />
      </Toggle>
      <Toggle value="right" size="icon" aria-label="右对齐">
        <AlignRight />
      </Toggle>
    </Toggle.Group>
  );
}
