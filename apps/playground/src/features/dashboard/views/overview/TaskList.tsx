import { Separator } from "@lorelum/lumen-ui/components/separator";
import { CheckCheck } from "lucide-react";
import { cn } from "cn";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@lorelum/lumen-ui/components/card";
import { Badge } from "@lorelum/lumen-ui/components/badge";
import { Field, FieldLabel } from "@lorelum/lumen-ui/components/field";
import type { Task } from "../../model/project";

export function TaskList({ tasks, onToggle }: { tasks: Task[]; onToggle: (id: string) => void }) {
  const done = tasks.filter((task) => task.done).length;
  return (
    <Card variant="soft">
      <CardHeader>
        <CardTitle>个人待办</CardTitle>
        <CardDescription>
          {tasks.length} 项待办，{done} 项已完成
        </CardDescription>
        <CardAction>
          <Badge variant="secondary">
            {done}/{tasks.length}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-6">
          {tasks.map((task) => (
            <Field key={task.id} orientation="horizontal">
              <Checkbox
                id={task.id}
                checked={task.done}
                onCheckedChange={() => onToggle(task.id)}
                aria-label={task.title}
              />
              <div className="min-w-0">
                <FieldLabel
                  htmlFor={task.id}
                  className={cn(task.done && "line-through opacity-60")}
                >
                  {task.title}
                </FieldLabel>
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
      </CardContent>
    </Card>
  );
}
