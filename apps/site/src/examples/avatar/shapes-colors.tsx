import { Avatar, AvatarFallback } from "@lorelum/lumen-ui/components/avatar";

const appearances = [
  { shape: "circle", color: "default", label: "Default Circle" },
  { shape: "rounded", color: "primary", label: "Primary Rounded" },
  { shape: "circle", color: "success", label: "Success Circle" },
  { shape: "rounded", color: "warning", label: "Warning Rounded" },
  { shape: "circle", color: "danger", label: "Danger Circle" },
  { shape: "rounded", color: "#7c3aed", label: "Custom Rounded" },
] as const;

export default function AvatarShapesColors() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      {appearances.map((appearance) => (
        <div key={appearance.label} className="flex flex-col items-center gap-2">
          <Avatar shape={appearance.shape} color={appearance.color}>
            <AvatarFallback>{appearance.label.slice(0, 1)}</AvatarFallback>
          </Avatar>
          <span className="text-xs text-muted-foreground">{appearance.label}</span>
        </div>
      ))}
    </div>
  );
}
