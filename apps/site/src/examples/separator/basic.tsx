import { Separator } from "@lorelum/lumen-ui/components/separator";

export default function SeparatorBasic() {
  return (
    <div className="grid w-full max-w-sm gap-4 text-sm">
      <div className="grid gap-1">
        <p className="font-medium">项目设置</p>
        <p className="text-muted-foreground">名称、描述与团队信息</p>
      </div>
      <Separator />
      <div className="grid gap-1">
        <p className="font-medium">通知偏好</p>
        <p className="text-muted-foreground">设置接收更新的方式</p>
      </div>
    </div>
  );
}
