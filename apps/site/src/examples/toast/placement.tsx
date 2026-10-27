import { Button } from "@lorelum/lumen-ui/components/button";
import { useToastManager } from "@lorelum/lumen-ui/components/toast";

export default function Example() {
  const toast = useToastManager();
  return (
    <div className="grid grid-cols-3 gap-2">
      {(
        [
          ["top-start", "上左"],
          ["top", "上中"],
          ["top-end", "上右"],
          ["bottom-start", "下左"],
          ["bottom", "下中"],
          ["bottom-end", "下右"],
        ] as const
      ).map(([placement, label]) => (
        <Button
          key={placement}
          size="sm"
          variant="glass"
          color="default"
          onClick={() =>
            toast.add({
              id: `position-${placement}`,
              title: `${label}通知`,
              type: "info",
              data: { placement },
            })
          }
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
