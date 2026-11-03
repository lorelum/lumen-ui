import * as React from "react";
import { Card, type CardProps } from "../components/card";
import { Status, type StatusState } from "../components/status";
import { Button, type ButtonProps } from "../components/button";

export type ToolConfirmationStatus = "pending" | "processing" | "allowed" | "denied";
export type ToolConfirmationProps = CardProps & { status?: ToolConfirmationStatus };
export type ToolConfirmationHeaderProps = Omit<React.ComponentPropsWithRef<"div">, "title"> & {
  title: string;
  description?: string;
};
export type ToolConfirmationContentProps = React.ComponentProps<typeof Card.Content>;
export type ToolConfirmationActionsProps = React.ComponentProps<typeof Card.Footer>;
export type ToolConfirmationAllowProps = ButtonProps;
export type ToolConfirmationDenyProps = ButtonProps;
const ConfirmationContext = React.createContext<ToolConfirmationStatus>("pending");
const states: Record<ToolConfirmationStatus, StatusState> = {
  pending: "waiting",
  processing: "running",
  allowed: "completed",
  denied: "cancelled",
};
const labels: Record<ToolConfirmationStatus, string> = {
  pending: "待确认",
  processing: "处理中",
  allowed: "已允许",
  denied: "已拒绝",
};
function ToolConfirmationRoot({ status = "pending", ...props }: ToolConfirmationProps) {
  return (
    <ConfirmationContext.Provider value={status}>
      <Card size="sm" {...props} data-tool-confirmation="" data-status={status} />
    </ConfirmationContext.Provider>
  );
}
function ToolConfirmationHeader({
  title,
  description,
  children,
  ...props
}: ToolConfirmationHeaderProps) {
  const status = React.useContext(ConfirmationContext);
  return (
    <Card.Header {...props}>
      <Card.Title>{title}</Card.Title>
      <Card.Action>
        <Status state={states[status]} size="sm" variant="clear">
          <Status.Indicator />
          <Status.Label>{labels[status]}</Status.Label>
        </Status>
      </Card.Action>
      {description && <Card.Description>{description}</Card.Description>}
      {children}
    </Card.Header>
  );
}
function ToolConfirmationAllow({ disabled, children, ...props }: ToolConfirmationAllowProps) {
  const status = React.useContext(ConfirmationContext);
  return (
    <Button size="sm" {...props} type="button" disabled={disabled || status !== "pending"}>
      {children ?? "允许"}
    </Button>
  );
}
function ToolConfirmationDeny({ disabled, children, ...props }: ToolConfirmationDenyProps) {
  const status = React.useContext(ConfirmationContext);
  return (
    <Button
      variant="flat"
      color="default"
      size="sm"
      {...props}
      type="button"
      disabled={disabled || status !== "pending"}
    >
      {children ?? "拒绝"}
    </Button>
  );
}
export const ToolConfirmation = Object.assign(ToolConfirmationRoot, {
  Header: ToolConfirmationHeader,
  Content: Card.Content,
  Actions: Card.Footer,
  Allow: ToolConfirmationAllow,
  Deny: ToolConfirmationDeny,
});
