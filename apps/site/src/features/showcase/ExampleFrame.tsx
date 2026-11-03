import { useEffect, useRef } from "react";
import { appearanceReady } from "@lorelum/lumen-ui-theme";
import { useAppearance } from "../appearance/appearance-context";
import { demos, type DemoKind } from "../../../../playground/src/app/model/demo";
export function ExampleFrame({ demo }: { demo: DemoKind }) {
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
  }, [settings, demo]);
  return (
    <iframe
      ref={frame}
      className="block h-[720px] w-full border-0 bg-background max-[900px]:h-[640px]"
      title={`${demos[demo].title} 实时示例`}
      src={`${demos[demo].href}?embed=1`}
    />
  );
}
