import { Button } from "@lorelum/lumen-ui/components/button";
import { useToastManager } from "@lorelum/lumen-ui/components/toast";

export default function Example() {
  const toast = useToastManager();
  return (
    <div className="flex gap-2">
      {(["panel", "smoked"] as const).map((material) => (
        <Button
          key={material}
          variant="glass"
          color="default"
          onClick={() =>
            toast.add({
              title: "预览已更新",
              description: "已应用新的通知材质。",
              data: { material },
            })
          }
        >
          {material === "panel" ? "Panel" : "Smoked"}
        </Button>
      ))}
    </div>
  );
}
