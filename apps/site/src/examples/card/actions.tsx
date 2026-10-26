import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Card } from "@lorelum/lumen-ui/components/card";

export default function CardActions() {
  const [favorite, setFavorite] = useState(false);
  const [archived, setArchived] = useState(false);

  return (
    <Card className="w-full max-w-md">
      <Card.Header>
        <Card.Title>{archived ? "Archived Release Notes" : "Release Notes"}</Card.Title>
        <Card.Description>Highlights from the latest release.</Card.Description>
        <Card.Action>
          <Button
            variant="clear"
            size="sm"
            aria-pressed={favorite}
            onClick={() => setFavorite((current) => !current)}
          >
            {favorite ? "Favorited" : "Favorite"}
          </Button>
        </Card.Action>
      </Card.Header>
      <Card.Content>Improved keyboard navigation and updated component styles.</Card.Content>
      <Card.Footer>
        <Button size="sm" onClick={() => setArchived((current) => !current)}>
          {archived ? "Restore" : "Archive"}
        </Button>
      </Card.Footer>
    </Card>
  );
}
