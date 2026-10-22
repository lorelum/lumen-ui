import { useState } from "react";
import { MoreHorizontal } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@lorelum/lumen-ui/components/dropdown-menu";
export default function DropdownMenuExample({
  portalContainer,
}: {
  portalContainer?: HTMLElement | null;
}) {
  const [action, setAction] = useState("尚未选择操作");
  return (
    <div className="flex items-center gap-4">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="glass" color="default" />}>
          <MoreHorizontal data-icon="inline-start" />
          项目操作
        </DropdownMenuTrigger>
        <DropdownMenuContent portalContainer={portalContainer}>
          <DropdownMenuGroup>
            <DropdownMenuLabel>当前项目</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => setAction("已打开项目详情")}>
              查看详情
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setAction("已收藏当前项目")}>
              收藏项目
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onClick={() => setAction("已归档演示项目")}>
              归档项目
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <p className="text-sm text-muted-foreground" role="status">
        {action}
      </p>
    </div>
  );
}
