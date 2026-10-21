import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@lorelum/lumen-ui/components/avatar";
export default function AvatarExample() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <Avatar size="sm">
        <AvatarFallback>予</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>序</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>禾</AvatarFallback>
      </Avatar>
      <AvatarGroup>
        <Avatar>
          <AvatarFallback>予</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>序</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>禾</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>
    </div>
  );
}
