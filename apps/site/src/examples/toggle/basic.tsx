import { Toggle } from "@lorelum/lumen-ui";
import { Pin } from "lucide-react";

export default function Example() {
  return (
    <Toggle>
      <Pin data-icon="inline-start" />
      置顶
    </Toggle>
  );
}
