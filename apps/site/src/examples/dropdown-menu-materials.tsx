import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@lorelum/lumen-ui/components/dropdown-menu";

type Layout = "list" | "grid";

function LayoutOptions({
  layout,
  onLayoutChange,
}: {
  layout: Layout;
  onLayoutChange: (layout: Layout) => void;
}) {
  return (
    <DropdownMenuGroup>
      <DropdownMenuLabel>项目布局</DropdownMenuLabel>
      <DropdownMenuRadioGroup
        value={layout}
        onValueChange={(value) => {
          if (value === "list" || value === "grid") onLayoutChange(value);
        }}
      >
        <DropdownMenuRadioItem value="list">列表</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="grid">网格</DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuGroup>
  );
}

export default function Materials() {
  const [layout, setLayout] = useState<Layout>("list");
  const projects = ["项目文档", "组件示例"];
  const projectCards = projects.map((project) => <p key={project}>{project}</p>);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="glass" color="default" />}>
            Panel
          </DropdownMenuTrigger>
          <DropdownMenuContent material="panel">
            <LayoutOptions layout={layout} onLayoutChange={setLayout} />
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="glass" color="default" />}>
            Smoked
          </DropdownMenuTrigger>
          <DropdownMenuContent material="smoked">
            <LayoutOptions layout={layout} onLayoutChange={setLayout} />
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <p className="text-sm text-muted-foreground" role="status" aria-live="polite">
        当前布局：{layout === "list" ? "列表" : "网格"}
      </p>
      {layout === "grid" ? (
        <div className="grid grid-cols-2 gap-3">{projectCards}</div>
      ) : (
        <div className="flex flex-col gap-3">{projectCards}</div>
      )}
    </div>
  );
}
