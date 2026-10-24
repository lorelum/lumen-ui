import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Avatar, AvatarFallback, AvatarImage } from "@lorelum/lumen-ui/components/avatar";

const brokenAvatar = "data:image/png;base64,AA==";
const modes = ["image", "broken", "none"] as const;
type Mode = (typeof modes)[number];

export default function AvatarFallbackExample() {
  const [mode, setMode] = useState<Mode>("image");
  const source =
    mode === "image" ? "/images/avatar-demo.svg" : mode === "broken" ? brokenAvatar : null;

  return (
    <div className="flex flex-col items-center gap-5">
      <Avatar size="xl">
        {source && <AvatarImage src={source} alt="Illustrated profile avatar" />}
        <AvatarFallback>MC</AvatarFallback>
      </Avatar>
      <div className="flex flex-wrap justify-center gap-2">
        {modes.map((option) => (
          <Button
            key={option}
            variant="clear"
            color="default"
            size="sm"
            aria-pressed={mode === option}
            onClick={() => setMode(option)}
          >
            {option === "image"
              ? "Working Image"
              : option === "broken"
                ? "Broken Image"
                : "No Image"}
          </Button>
        ))}
      </div>
    </div>
  );
}
