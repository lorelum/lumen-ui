import { useState } from "react";
import { Avatar } from "@lorelum/lumen-ui/components/avatar";

const members = ["MC", "AL", "JD", "RK", "ST"];

export default function AvatarGroupExample() {
  const [expanded, setExpanded] = useState(false);
  const visibleMembers = expanded ? members : members.slice(0, 2);

  return (
    <Avatar.Group size="lg" shape="circle">
      {visibleMembers.map((member) => (
        <Avatar key={member}>
          <Avatar.Fallback>{member}</Avatar.Fallback>
        </Avatar>
      ))}
      <Avatar.GroupCount
        render={
          <button
            type="button"
            aria-label={expanded ? "Collapse additional members" : "Show additional members"}
            aria-expanded={expanded}
          />
        }
        onClick={() => setExpanded((current) => !current)}
      >
        {expanded ? "−3" : "+3"}
      </Avatar.GroupCount>
    </Avatar.Group>
  );
}
