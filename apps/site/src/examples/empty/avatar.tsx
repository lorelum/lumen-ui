import { Avatar } from "@lorelum/lumen-ui/components/avatar";
import { Empty } from "@lorelum/lumen-ui/components/empty";

export default function EmptyAvatar() {
  return (
    <Empty material={{ preset: "panel", transmission: 0 }}>
      <Empty.Header>
        <Empty.Media>
          <Avatar size="lg">
            <Avatar.Artwork aria-label="玻璃头像" />
          </Avatar>
        </Empty.Media>
        <Empty.Title>暂未分配负责人</Empty.Title>
        <Empty.Description>分配后，负责人头像会显示在这里。</Empty.Description>
      </Empty.Header>
    </Empty>
  );
}
