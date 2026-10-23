import { useState } from "react";
import { Folder, MoreHorizontal } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@lorelum/lumen-ui/components/dropdown-menu";

const destinations = ["设计", "待评审", "已归档"];

export default function DropdownMenuSubmenu() {
  const [folder, setFolder] = useState("项目");

  return (
    <div className="flex flex-col items-start gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="glass" color="default" />}>
          <MoreHorizontal data-icon="inline-start" />
          文档操作
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuLabel>文档：组件指南.md</DropdownMenuLabel>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <Folder data-icon="inline-start" />
                移动到
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuGroup>
                  <DropdownMenuLabel>目标文件夹</DropdownMenuLabel>
                  {destinations.map((destination) => (
                    <DropdownMenuItem key={destination} onClick={() => setFolder(destination)}>
                      {destination}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <p className="text-sm text-muted-foreground" role="status" aria-live="polite">
        组件指南.md 所在文件夹：{folder}
      </p>
    </div>
  );
}
