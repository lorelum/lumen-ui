import { Avatar, AvatarArtwork } from "@lorelum/lumen-ui/components/avatar";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@lorelum/lumen-ui";

export default function EmptyAvatar() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia>
          <Avatar size="lg">
            <AvatarArtwork aria-label="玻璃头像" />
          </Avatar>
        </EmptyMedia>
        <EmptyTitle>暂未分配负责人</EmptyTitle>
        <EmptyDescription>分配后，负责人头像会显示在这里。</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
