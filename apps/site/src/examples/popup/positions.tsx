import { Button } from "@lorelum/lumen-ui/components/button";
import { Popup } from "@lorelum/lumen-ui/components/popup";

const positions = [
  { side: "top", label: "Top" },
  { side: "right", label: "Right" },
  { side: "bottom", label: "Bottom" },
  { side: "left", label: "Left" },
] as const;

export default function PopupPositions() {
  return (
    <div className="grid grid-cols-2 gap-5">
      {positions.map(({ side, label }) => (
        <Popup key={side}>
          <Popup.Trigger render={<Button variant="clear" color="default" size="sm" />}>
            {label}
          </Popup.Trigger>
          <Popup.Content side={side}>
            <Popup.Title>{label}</Popup.Title>
            <Popup.Description>面板位于触发器的 {label} 侧。</Popup.Description>
          </Popup.Content>
        </Popup>
      ))}
    </div>
  );
}
