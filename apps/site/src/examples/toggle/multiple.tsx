import { Toggle } from "@lorelum/lumen-ui";
import { Bold, Italic, Underline } from "lucide-react";

export default function Example() {
  return (
    <Toggle.Group multiple defaultValue={["bold"]} aria-label="文字格式">
      <Toggle value="bold" size="icon" aria-label="加粗">
        <Bold />
      </Toggle>
      <Toggle value="italic" size="icon" aria-label="斜体">
        <Italic />
      </Toggle>
      <Toggle value="underline" size="icon" aria-label="下划线">
        <Underline />
      </Toggle>
    </Toggle.Group>
  );
}
