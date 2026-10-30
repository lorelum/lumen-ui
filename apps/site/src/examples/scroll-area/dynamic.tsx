import { useRef, useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { ScrollArea } from "@lorelum/lumen-ui/components/scroll-area";

export default function ScrollAreaDynamic() {
  const [count, setCount] = useState(3);
  const viewport = useRef<HTMLDivElement>(null);
  return (
    <div className="flex w-80 max-w-full flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => setCount((value) => value + 4)}>
          Add Notes
        </Button>
        <Button size="sm" variant="flat" onClick={() => setCount(3)}>
          Reset
        </Button>
        <Button size="sm" variant="flat" onClick={() => viewport.current?.scrollTo({ top: 0 })}>
          Top
        </Button>
      </div>
      <ScrollArea edgeFade className="h-48 rounded-xl" material="panel">
        <ScrollArea.Viewport ref={viewport} aria-label="Notes">
          <ScrollArea.Content className="space-y-3 p-4">
            {Array.from({ length: count }, (_, index) => (
              <p key={index}>Note {index + 1}</p>
            ))}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar />
      </ScrollArea>
    </div>
  );
}
