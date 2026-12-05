import { Avatar } from "@lorelum/lumen-ui/components/avatar";
import type { Member } from "../../model/project";

const memberColors: Record<string, string> = {
  lin: "#2296f8",
  chen: "#6366f1",
  zhou: "#0ea5e9",
  su: "#f59e0b",
  xu: "#10b981",
};

export function MemberAvatar({
  member,
  size = "default",
}: {
  member: Member;
  size?: "sm" | "default" | "lg";
}) {
  return (
    <Avatar size={size} title={member.name} color={memberColors[member.id]}>
      <Avatar.Artwork paused aria-label={member.name} />
    </Avatar>
  );
}
