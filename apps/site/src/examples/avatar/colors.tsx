import { Avatar } from "@lorelum/lumen-ui/components/avatar";

const colors = [
  { color: "default", label: "Default" },
  { color: "primary", label: "Primary" },
  { color: "success", label: "Success" },
  { color: "warning", label: "Warning" },
  { color: "danger", label: "Danger" },
  { color: "#7c3aed", label: "Custom" },
] as const;

export default function AvatarColors() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      {colors.map(({ color, label }) => (
        <div key={label} className="flex flex-col items-center gap-2">
          <Avatar color={color}>
            <Avatar.Fallback>{label.slice(0, 1)}</Avatar.Fallback>
          </Avatar>
          <span className="text-xs text-muted-foreground">{label}</span>
        </div>
      ))}
    </div>
  );
}
