import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@lorelum/lumen-ui/components/card";
import { Input } from "@lorelum/lumen-ui/components/input";
import { Badge } from "@lorelum/lumen-ui/components/badge";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
} from "@lorelum/lumen-ui/components/empty";
import { members } from "../../model/demo-data";
import type { Project } from "../../model/project";
import { MemberAvatar } from "../components/MemberAvatar";
export function MembersView({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const filtered = members.filter((m) => `${m.name}${m.role}`.includes(query.trim()));
  return (
    <div className="flex flex-col gap-6">
      <Input
        aria-label="搜索团队成员"
        placeholder="搜索姓名或职责…"
        className="max-w-sm"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((m) => (
          <Card key={m.id}>
            <CardHeader>
              <MemberAvatar member={m} size="lg" />
              <CardTitle>{m.name}</CardTitle>
              <CardDescription>{m.role}</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between gap-3">
              <span className="text-sm text-muted-foreground">
                负责 {projects.filter((p) => p.ownerId === m.id).length} 个项目
              </span>
              <Badge variant={m.online ? "success" : "secondary"}>
                {m.online ? "在线" : "离线"}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
      {!filtered.length && (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>没有找到成员</EmptyTitle>
            <EmptyDescription>请尝试其他姓名或职责。</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </div>
  );
}
