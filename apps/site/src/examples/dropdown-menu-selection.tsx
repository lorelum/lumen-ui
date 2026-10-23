import { useState } from "react";
import { Settings2 } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuCheckboxItem,
} from "@lorelum/lumen-ui/components/dropdown-menu";

type Layout = "list" | "grid";

const projects = [
  {
    name: "组件指南改版",
    description: "整理菜单、表单和布局组件的用法。",
    activity: "进行中",
  },
  {
    name: "主题变量更新",
    description: "检查亮暗模式下的颜色与材质。",
    activity: "待评审",
  },
];

export default function DropdownMenuSelection() {
  const [layout, setLayout] = useState<Layout>("list");
  const [showDescriptions, setShowDescriptions] = useState(true);
  const [showActivity, setShowActivity] = useState(true);
  const projectCards = projects.map((project) => (
    <article key={project.name} className="flex flex-col gap-1">
      <p>{project.name}</p>
      {showDescriptions && <p className="text-sm text-muted-foreground">{project.description}</p>}
      {showActivity && <p className="text-sm text-muted-foreground">状态：{project.activity}</p>}
    </article>
  ));

  return (
    <div className="flex flex-col items-start gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="glass" color="default" />}>
          <Settings2 data-icon="inline-start" />
          视图设置
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuLabel>布局</DropdownMenuLabel>
            <DropdownMenuRadioGroup
              value={layout}
              onValueChange={(value) => {
                if (value === "list" || value === "grid") setLayout(value);
              }}
            >
              <DropdownMenuRadioItem value="list">列表</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="grid">网格</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
          <DropdownMenuGroup>
            <DropdownMenuLabel>显示选项</DropdownMenuLabel>
            <DropdownMenuCheckboxItem
              checked={showDescriptions}
              closeOnClick={false}
              onCheckedChange={setShowDescriptions}
            >
              显示描述
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={showActivity}
              closeOnClick={false}
              onCheckedChange={setShowActivity}
            >
              显示状态
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <p className="text-sm text-muted-foreground" role="status" aria-live="polite">
        当前布局：{layout === "list" ? "列表" : "网格"}；描述：
        {showDescriptions ? "显示" : "隐藏"}；状态：{showActivity ? "显示" : "隐藏"}
      </p>
      {layout === "grid" ? (
        <div className="grid grid-cols-2 gap-3">{projectCards}</div>
      ) : (
        <div className="flex flex-col gap-3">{projectCards}</div>
      )}
    </div>
  );
}
