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
              title: "文档已保存",
              description: size === "sm" ? undefined : "修改已同步到团队空间。",
              type: "success",
              data: { size },
            })
          }
        >
          {size === "sm" ? "Compact" : size === "lg" ? "Relaxed" : "Default"}
        </Button>
      ))}
    </div>
  );
}
