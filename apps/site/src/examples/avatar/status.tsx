import { Clock3, Minus, X, Check } from "lucide-react";
import { Avatar, AvatarBadge, AvatarFallback } from "@lorelum/lumen-ui/components/avatar";

const statuses = [
  { status: "online", label: "Online", icon: Check },
  { status: "offline", label: "Offline", icon: X },
  { status: "busy", label: "Busy", icon: Minus },
  { status: "away", label: "Away", icon: Clock3 },
] as const;

export default function AvatarStatus() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      {statuses.map(({ status, label, icon: Icon }) => (
        <div key={status} className="flex flex-col items-center gap-2">
          <Avatar size="lg">
            <AvatarFallback>MC</AvatarFallback>
            <AvatarBadge status={status} label={`${label} status`}>
              <Icon aria-hidden="true" />
            </AvatarBadge>
          </Avatar>
          <span className="text-xs text-muted-foreground">{label}</span>
        </div>
      ))}
    </div>
  );
}
