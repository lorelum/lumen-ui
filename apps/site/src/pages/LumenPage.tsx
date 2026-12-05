import { SiteHeader } from "../app/SiteHeader";
import { useLumen } from "../features/lumen/view-models/use-lumen";
import { LumenControls } from "../features/lumen/views/LumenControls";
import { LumenPreview } from "../features/lumen/views/LumenPreview";

export function LumenPage() {
  const model = useLumen();
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader fullWidth />
      <main className="grid h-[calc(100dvh-3.75rem)] grid-cols-[minmax(0,1fr)_372px] overflow-hidden max-[860px]:h-auto max-[860px]:min-h-[calc(100dvh-3.75rem)] max-[860px]:grid-cols-1 max-[860px]:overflow-visible">
        <LumenPreview model={model} />
        <LumenControls model={model} />
      </main>
    </div>
  );
}
