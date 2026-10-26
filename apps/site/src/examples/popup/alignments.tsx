import { Button } from "@lorelum/lumen-ui/components/button";
import { Popup } from "@lorelum/lumen-ui/components/popup";

const alignments = [
  { align: "start", label: "Start" },
  { align: "center", label: "Center" },
  { align: "end", label: "End" },
] as const;

export default function PopupAlignments() {
  return (
    <div className="flex flex-wrap gap-4">
      {alignments.map(({ align, label }) => (
        <Popup key={align}>
          <Popup.Trigger
            render={<Button className="w-28" variant="clear" color="default" size="sm" />}
          >
            {label}
          </Popup.Trigger>
          <Popup.Content align={align} side="bottom">
            <Popup.Title>{label}</Popup.Title>
            <Popup.Description>相对于触发器的 {label} 对齐。</Popup.Description>
          </Popup.Content>
        </Popup>
      ))}
    </div>
  );
}
