import { useLumen } from "../features/lumen/view-models/use-lumen";
import { LumenPreview } from "../features/lumen/views/LumenPreview";
import { LumenControls } from "../features/lumen/views/LumenControls";

export function LumenPage() {
  const model = useLumen();
  return (
    <main className="grid h-dvh grid-cols-[minmax(0,1fr)_360px] overflow-hidden max-[759px]:h-auto max-[759px]:min-h-dvh max-[759px]:grid-cols-1 max-[759px]:overflow-visible">
      <LumenPreview model={model} />
      <LumenControls model={model} />
    </main>
  );
}
