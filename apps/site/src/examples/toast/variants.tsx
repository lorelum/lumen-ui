import { Button } from "@lorelum/lumen-ui/components/button";
import { useToastManager } from "@lorelum/lumen-ui/components/toast";

export default function Example() {
  const toast = useToastManager();
  return (
    <div className="flex gap-2">
      {(["panel", "soft", "glass", "solid"] as const).map((variant) => (
        <Button
          key={variant}
          variant="glass"
          color="default"
          onClick={() =>
            toast.add({
              title: "设置已更新",
              description: "新的偏好已经生效。",
              type: "success",
              data: { variant },
            })
          }
        >
          {variant === "panel"
            ? "Panel"
            : variant === "soft"
              ? "Soft"
              : variant === "glass"
                ? "Glass"
                : "Solid"}
        </Button>
      ))}
    </div>
  );
}
