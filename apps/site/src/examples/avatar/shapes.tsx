import { Avatar } from "@lorelum/lumen-ui/components/avatar";

const shapes = ["circle", "rounded"] as const;

export default function AvatarShapes() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      {shapes.map((shape) => (
        <div key={shape} className="flex flex-col items-center gap-2">
          <Avatar shape={shape}>
            <Avatar.Fallback>MC</Avatar.Fallback>
          </Avatar>
          <span className="text-xs text-muted-foreground">
            {shape === "circle" ? "Circle" : "Rounded"}
          </span>
        </div>
      ))}
    </div>
  );
}
