import { Badge } from "@lorelum/lumen-ui/components/badge";
export default function BadgeExample() {
  return (
    <div className="flex flex-wrap gap-3">
      <Badge>进行中</Badge>
      <Badge variant="secondary">未开始</Badge>
      <Badge variant="success">已完成</Badge>
      <Badge variant="warning">待评审</Badge>
      <Badge variant="destructive">失败</Badge>
      <Badge variant="outline">描边</Badge>
    </div>
  );
}
