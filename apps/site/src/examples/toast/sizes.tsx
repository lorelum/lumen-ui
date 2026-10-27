import { Button } from "@lorelum/lumen-ui/components/button";
import { useToastManager } from "@lorelum/lumen-ui/components/toast";

export default function Example() {
  const toast = useToastManager();
  return (
    <div className="flex gap-2">
      {(["sm", "default", "lg"] as const).map((size) => (
        <Button
          key={size}
          variant="glass"
          color="default"
          onClick={() =>
            toast.add({
              title: "文件已保存",
              description: "所有更改已同步。",
              type: "success",
              data: { size },
            })
          }
        >
          {size === "sm" ? "Small" : size === "lg" ? "Large" : "Default"}
        </Button>
      ))}
    </div>
  );
}
