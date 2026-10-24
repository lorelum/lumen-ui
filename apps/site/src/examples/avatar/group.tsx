import { useState } from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@lorelum/lumen-ui/components/avatar";

const members = ["MC", "AL", "JD", "RK", "ST"];

export default function AvatarGroupExample() {
  const [expanded, setExpanded] = useState(false);
  const visibleMembers = expanded ? members : members.slice(0, 2);

  return (
    <AvatarGroup size="lg" shape="circle">
      {visibleMembers.map((member) => (
        <Avatar key={member}>
          <AvatarFallback>{member}</AvatarFallback>
        </Avatar>
      ))}
      <AvatarGroupCount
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
      </AvatarGroupCount>
    </AvatarGroup>
  );
}
