import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import {
  Toast,
  useToastManager,
  type ToastViewportProps,
} from "@lorelum/lumen-ui/components/toast";

function Controls({
  onPlacement,
}: {
  onPlacement: (placement: NonNullable<ToastViewportProps["placement"]>) => void;
}) {
  const toast = useToastManager();
  return (
    <>
      {(["top-start", "top-end", "bottom-start", "bottom-end"] as const).map((placement) => (
        <Button
          key={placement}
          size="sm"
          variant="glass"
          color="default"
          onClick={() => {
            onPlacement(placement);
            toast.add({ id: "placement", title: "通知位置", description: placement });
          }}
        >
          {placement}
        </Button>
      ))}
    </>
  );
}
export default function Example() {
  const [placement, setPlacement] = useState<ToastViewportProps["placement"]>("bottom-end");
  return (
    <Toast.Provider>
      <div className="flex flex-wrap justify-center gap-2">
        <Controls onPlacement={setPlacement} />
      </div>
      <Toast.Viewport placement={placement} />
    </Toast.Provider>
  );
}
