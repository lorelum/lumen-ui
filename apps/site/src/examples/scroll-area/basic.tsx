import { ScrollArea } from "@lorelum/lumen-ui/components/scroll-area";

export default function ScrollAreaBasic() {
  return (
    <ScrollArea className="h-56 w-72">
      <ScrollArea.Viewport aria-label="Project files">
        <ScrollArea.Content className="space-y-3 p-4">
          {Array.from({ length: 16 }, (_, index) => (
            <p key={index}>Project note {index + 1}</p>
          ))}
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar />
    </ScrollArea>
  );
}
