import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Badge } from "@lorelum/lumen-ui/components/badge";

const initialTags = ["Design", "Frontend", "Review"];

export default function BadgeRemovable() {
  const [tags, setTags] = useState(initialTags);

  return (
    <div className="flex flex-col items-start gap-4">
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge key={tag}>
            {tag}
            <Badge.Remove
              aria-label={`Remove ${tag}`}
              onClick={() => setTags((current) => current.filter((item) => item !== tag))}
            />
          </Badge>
        ))}
      </div>
      <Button
        variant="clear"
        color="default"
        size="sm"
        disabled={tags.length === initialTags.length}
        onClick={() => setTags(initialTags)}
      >
        Restore All
      </Button>
    </div>
  );
}
