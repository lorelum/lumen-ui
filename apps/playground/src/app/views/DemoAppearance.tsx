import { SlidersHorizontal } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Popup } from "@lorelum/lumen-ui/components/popup";
import { AppearanceFields } from "./AppearanceFields";
import type { useAppearance } from "../model/use-appearance";

export function DemoAppearance({ appearance }: { appearance: ReturnType<typeof useAppearance> }) {
  if (appearance.embedded) return null;
  return (
    <Popup>
      <Popup.Trigger render={<Button variant="clear" color="default" size="sm" />}>
        <SlidersHorizontal data-icon="inline-start" />
        外观
      </Popup.Trigger>
      <Popup.Content align="end" className="w-[min(560px,calc(100vw-32px))]">
        <Popup.Title className="mb-5">外观</Popup.Title>
        <AppearanceFields
          settings={appearance.settings}
          onChange={appearance.update}
          onReset={appearance.reset}
        />
      </Popup.Content>
    </Popup>
  );
}
