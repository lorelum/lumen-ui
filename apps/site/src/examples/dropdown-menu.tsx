import { useState } from "react";
import { Archive, Copy, MoreHorizontal, Star } from "lucide-react";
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
  const [isFavorite, setIsFavorite] = useState(false);
  const [isArchived, setIsArchived] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const projectName = "组件指南改版";

  const copyProjectName = async () => {
    try {
      await navigator.clipboard.writeText(projectName);
      setCopyStatus("项目名称已复制");
    } catch {
      setCopyStatus("浏览器未授予剪贴板访问权限");
    }
  };

  return (
    <div className="flex flex-col items-start gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="glass" color="default" />}>
          <MoreHorizontal data-icon="inline-start" />
          项目操作
        </DropdownMenuTrigger>
        <DropdownMenuContent portalContainer={portalContainer}>
          <DropdownMenuGroup>
            <DropdownMenuLabel>{projectName}</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => setIsFavorite((favorite) => !favorite)}>
              <Star data-icon="inline-start" />
              {isFavorite ? "取消收藏" : "收藏项目"}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => void copyProjectName()}>
              <Copy data-icon="inline-start" />
              复制项目名称
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>项目状态</DropdownMenuLabel>
            <DropdownMenuItem inset disabled>
              需要管理员权限
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              disabled={isArchived}
              onClick={() => setIsArchived(true)}
            >
              <Archive data-icon="inline-start" />
              {isArchived ? "已归档" : "归档项目"}
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <p className="text-sm text-muted-foreground" role="status">
        {isArchived ? "已归档" : isFavorite ? "已收藏" : "未收藏"}
        {copyStatus && ` · ${copyStatus}`}
      </p>
    </div>
  );
}
