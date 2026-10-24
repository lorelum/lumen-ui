import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@lorelum/lumen-ui/components/card";

export default function CardActions() {
  const [favorite, setFavorite] = useState(false);
  const [archived, setArchived] = useState(false);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>{archived ? "Archived Release Notes" : "Release Notes"}</CardTitle>
        <CardDescription>Highlights from the latest release.</CardDescription>
        <CardAction>
          <Button
            variant="clear"
            size="sm"
            aria-pressed={favorite}
            onClick={() => setFavorite((current) => !current)}
          >
            {favorite ? "Favorited" : "Favorite"}
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>Improved keyboard navigation and updated component styles.</CardContent>
      <CardFooter>
        <Button size="sm" onClick={() => setArchived((current) => !current)}>
          {archived ? "Restore" : "Archive"}
        </Button>
      </CardFooter>
    </Card>
  );
}
