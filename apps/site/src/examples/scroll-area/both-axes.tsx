import { ScrollArea } from "@lorelum/lumen-ui/components/scroll-area";

export default function ScrollAreaBothAxes() {
  return (
    <ScrollArea edgeFade edgeFadeSize={40} className="h-64 w-80 max-w-full">
      <ScrollArea.Viewport aria-label="Build output">
        <ScrollArea.Content className="p-4">
          <pre className="w-max text-sm leading-7">
            {Array.from(
              { length: 24 },
              (_, index) =>
                `${String(index + 1).padStart(2, "0")}   Build package @workspace/component-${index + 1}    TypeScript declarations generated successfully`,
            ).join("\n")}
          </pre>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="vertical" />
      <ScrollArea.Scrollbar orientation="horizontal">
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
      <ScrollArea.Corner />
    </ScrollArea>
  );
}
