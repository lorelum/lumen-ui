import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@lorelum/lumen-ui";
import { Input } from "@lorelum/lumen-ui/components/input";

const projects = ["设计系统", "文档站", "发布清单"];

export default function EmptySearch() {
  const [query, setQuery] = useState("未收录的项目");
  const filteredProjects = projects.filter((project) => project.includes(query.trim()));

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Input aria-label="搜索项目" placeholder="搜索项目" value={query} onValueChange={setQuery} />
      {filteredProjects.length > 0 ? (
        <ul className="m-0 w-full max-w-sm space-y-1 pl-5 text-left">
          {filteredProjects.map((project) => (
            <li key={project}>{project}</li>
          ))}
        </ul>
      ) : (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Search />
            </EmptyMedia>
            <EmptyTitle>没有找到匹配的项目</EmptyTitle>
            <EmptyDescription>清除关键词后查看全部项目。</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="clear" color="default" size="sm" onClick={() => setQuery("")}>
              清除关键词
            </Button>
          </EmptyContent>
        </Empty>
      )}
    </div>
  );
}
