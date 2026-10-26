import { Avatar } from "@lorelum/lumen-ui/components/avatar";
import type { Member } from "../../model/project";

export function MemberAvatar({
  member,
  size = "default",
}: {
  member: Member;
  size?: "sm" | "default" | "lg";
}) {
  return (
    <Avatar size={size} title={member.name}>
      <Avatar.Fallback>{member.initials}</Avatar.Fallback>
    </Avatar>
  );
}
