import { useState } from "react";
import { Avatar, AvatarArtwork } from "@lorelum/lumen-ui/components/avatar";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Input } from "@lorelum/lumen-ui/components/input";
import { colorSchemes, defaultAppearance } from "@lorelum/lumen-ui/themes";

export default function AvatarArtworkExample() {
  const [color, setColor] = useState<string>();
  const defaultCustomColor = colorSchemes.find(
    (scheme) => scheme.id === defaultAppearance.color,
  )?.color;
  const [paused, setPaused] = useState(false);
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <AvatarArtwork
        color={color}
        paused={paused}
        className="size-64 sm:size-72"
        aria-label="放大的磨砂玻璃头像"
      />
      <div className="flex items-center gap-4">
        <Avatar size="xl" color={color}>
          <AvatarArtwork paused={paused} aria-label="实际尺寸的玻璃头像" />
        </Avatar>
        <Input
          type="color"
          aria-label="自定义头像颜色"
          defaultValue={defaultCustomColor}
          onChange={(event) => setColor(event.target.value)}
          className="w-16"
        />
        <Button
          variant="flat"
          color="default"
          size="sm"
          disabled={!color}
          onClick={() => setColor(undefined)}
        >
          Theme
        </Button>
        <Button
          variant="flat"
          color="default"
          size="sm"
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? "Play" : "Pause"}
        </Button>
      </div>
    </div>
  );
}
