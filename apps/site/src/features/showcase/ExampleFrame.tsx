import { useEffect, useRef } from "react";
import { appearanceReady } from "@lorelum/lumen-ui-theme";
import { useAppearance } from "../appearance/appearance-context";
export function ExampleFrame() {
  const frame = useRef<HTMLIFrameElement>(null);
  const { settings } = useAppearance();
  useEffect(() => {
    function send() {
      frame.current?.contentWindow?.postMessage(
        { type: "lumen-ui:appearance", settings },
        location.origin,
      );
    }
    function receive(event: MessageEvent<unknown>) {
      if (
        event.origin === location.origin &&
        event.source === frame.current?.contentWindow &&
        event.data &&
        typeof event.data === "object" &&
        "type" in event.data &&
        event.data.type === appearanceReady
      )
        send();
    }
    window.addEventListener("message", receive);
    send();
    return () => window.removeEventListener("message", receive);
  }, [settings.mode, settings.color, settings.radius, settings.preset]);
  return (
    <iframe
      ref={frame}
      className="block h-[720px] w-full border-0 bg-background max-[900px]:h-[640px]"
      title="Dashboard 实时示例"
      src="/examples/dashboard/?embed=1"
    />
  );
}
