import { Separator } from "@lorelum/lumen-ui/components/separator";
import { CheckCheck } from "lucide-react";
import { cn } from "cn";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { Card } from "@lorelum/lumen-ui/components/card";
import { Badge } from "@lorelum/lumen-ui/components/badge";
import { Field } from "@lorelum/lumen-ui/components/field";
import type { Task } from "../../model/project";

export function TaskList({ tasks, onToggle }: { tasks: Task[]; onToggle: (id: string) => void }) {
  const done = tasks.filter((task) => task.done).length;
  return (
    <Card material="flat" shadow="none">
      <Card.Header>
        <Card.Title>个人待办</Card.Title>
        <Card.Description>
          {tasks.length} 项待办，{done} 项已完成
        </Card.Description>
        <Card.Action>
          <Badge variant="flat">
            {done}/{tasks.length}
          </Badge>
        </Card.Action>
      </Card.Header>
      <Card.Content>
        <div className="flex flex-col gap-6">
          {tasks.map((task) => (
            <Field key={task.id} orientation="horizontal">
              <Checkbox
                id={task.id}
                variant="flat"
                checked={task.done}
                onCheckedChange={() => onToggle(task.id)}
                aria-label={task.title}
              />
              <div className="min-w-0">
                <Field.Label
                  htmlFor={task.id}
                  className={cn(task.done && "line-through opacity-60")}
                >
                  {task.title}
                </Field.Label>
                <p className="mt-1 text-xs text-muted-foreground">{task.context}</p>
              </div>
            </Field>
          ))}
        </div>
        <Separator className="mt-6" />
        <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <CheckCheck className="size-4 text-success" />
          {done === tasks.length ? "这一组待办已全部完成" : `还有 ${tasks.length - done} 项待办`}
        </div>
      </Card.Content>
    </Card>
  );
}
