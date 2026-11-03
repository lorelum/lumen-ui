import { AppearanceFields } from "../../../../playground/src/app/views/AppearanceFields";
import { useAppearance } from "./appearance-context";
import { usePreviewPortal, PreviewSurface } from "./PreviewSurface";

function Controls() {
  const { settings, update, reset } = useAppearance();
  const portal = usePreviewPortal();
  return (
    <AppearanceFields
      settings={settings}
      onChange={update}
      onReset={reset}
      portalContainer={portal}
    />
  );
}

export function AppearanceControls() {
  return (
    <PreviewSurface className="!min-h-0 !py-6">
      <Controls />
    </PreviewSurface>
  );
}
