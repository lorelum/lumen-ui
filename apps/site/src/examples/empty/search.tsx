import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Empty } from "@lorelum/lumen-ui/components/empty";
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
          <Empty.Header>
            <Empty.Media variant="icon">
              <Search />
            </Empty.Media>
            <Empty.Title>没有找到匹配的项目</Empty.Title>
            <Empty.Description>清除关键词后查看全部项目。</Empty.Description>
          </Empty.Header>
          <Empty.Content>
            <Button variant="clear" color="default" size="sm" onClick={() => setQuery("")}>
              清除关键词
            </Button>
          </Empty.Content>
        </Empty>
      )}
    </div>
  );
}
