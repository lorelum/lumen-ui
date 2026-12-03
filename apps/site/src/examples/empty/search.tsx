import { useRef, useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Card } from "@lorelum/lumen-ui/components/card";
import { Empty } from "@lorelum/lumen-ui/components/empty";
import { Input } from "@lorelum/lumen-ui/components/input";

const projects = ["设计系统", "文档站", "发布清单"];

export default function EmptySearch() {
  const [query, setQuery] = useState("未收录的项目");
  const inputRef = useRef<HTMLInputElement>(null);
  const filteredProjects = projects.filter((project) => project.includes(query.trim()));

  return (
    <Card
      material={{ preset: "panel", transmission: 0 }}
      className="flex w-full max-w-md flex-col gap-4 p-6"
    >
      <Input
        ref={inputRef}
        aria-label="搜索项目"
        placeholder="搜索项目"
        value={query}
        onValueChange={setQuery}
      />
      <p className="sr-only" role="status" aria-atomic="true">
        找到 {filteredProjects.length} 个项目
      </p>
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
              <Search aria-hidden="true" />
            </Empty.Media>
            <Empty.Title>没有找到匹配的项目</Empty.Title>
            <Empty.Description>清除关键词，或尝试其他项目名称。</Empty.Description>
          </Empty.Header>
          <Empty.Content>
            <Button
              variant="clear"
              color="default"
              size="sm"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
            >
              清除关键词
            </Button>
          </Empty.Content>
        </Empty>
      )}
    </Card>
  );
}
