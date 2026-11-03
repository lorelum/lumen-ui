import * as React from "react";
import { cn } from "cn";
import { Card, type CardProps } from "../components/card";
import { Progress } from "../components/progress";
import { Status, type StatusState } from "../components/status";

export type PlanProps = CardProps;
export type PlanHeaderProps = Omit<React.ComponentPropsWithRef<"div">, "title"> & {
  title: string;
  description?: string;
  progress?: number;
};
export type PlanListProps = React.ComponentPropsWithRef<"ol">;
export type PlanStepProps = Omit<React.ComponentPropsWithRef<"li">, "title"> & {
  title: React.ReactNode;
  description?: string;
  status: StatusState;
};
export type PlanActionsProps = React.ComponentProps<typeof Card.Footer>;
function PlanRoot(props: PlanProps) {
  return <Card size="sm" {...props} data-plan="" />;
}
function PlanHeader({ title, description, progress, children, ...props }: PlanHeaderProps) {
  return (
    <Card.Header {...props}>
      <Card.Title>{title}</Card.Title>
      {description && <Card.Description>{description}</Card.Description>}
      {progress !== undefined && (
        <Progress value={progress} size="sm" className="col-span-full" aria-label="计划进度">
          <Progress.Label>计划进度</Progress.Label>
          <Progress.Value />
          <Progress.Track />
        </Progress>
      )}
      {children}
    </Card.Header>
  );
}
function PlanList({ className, ...props }: PlanListProps) {
  return (
    <ol
      {...props}
      data-plan-list=""
      className={cn("m-0 grid list-none gap-4 px-(--card-spacing)", className)}
    />
  );
}
function PlanStep({ title, description, status, children, className, ...props }: PlanStepProps) {
  return (
    <li
      {...props}
      data-plan-step=""
      data-status={status}
      className={cn("flex min-w-0 items-start gap-3", className)}
    >
      <Status state={status} variant="clear" size="sm" className="mt-0.5 shrink-0">
        <Status.Indicator />
        <Status.Label className="sr-only" />
      </Status>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium">{title}</div>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
        {children}
      </div>
    </li>
  );
}
export const Plan = Object.assign(PlanRoot, {
  Header: PlanHeader,
  List: PlanList,
  Step: PlanStep,
  Actions: Card.Footer,
});
