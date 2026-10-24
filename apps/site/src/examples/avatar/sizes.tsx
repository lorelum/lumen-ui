import { Avatar, AvatarArtwork } from "@lorelum/lumen-ui/components/avatar";

const sizes = ["sm", "default", "lg", "xl"] as const;

export default function AvatarSizes() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      {sizes.map((size) => (
        <div key={size} className="flex flex-col items-center gap-2">
          <Avatar size={size}>
            <AvatarArtwork aria-label="玻璃头像" />
          </Avatar>
          <span className="text-xs text-muted-foreground">
            {{ sm: "Small", default: "Default", lg: "Large", xl: "Extra Large" }[size]}
          </span>
        </div>
      ))}
    </div>
  );
}
