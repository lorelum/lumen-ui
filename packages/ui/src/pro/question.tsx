import * as React from "react";
import { Fieldset } from "@base-ui/react/fieldset";
import { Form, type FormProps } from "../components/form";
import { Card, type CardProps } from "../components/card";
import { Status } from "../components/status";
import { Button, type ButtonProps } from "../components/button";

export type QuestionStatus = "pending" | "answered";
export type QuestionProps<Values extends Record<string, unknown> = Record<string, unknown>> =
  FormProps<Values> & { status?: QuestionStatus; surfaceProps?: CardProps };
export type QuestionHeaderProps = Omit<React.ComponentPropsWithRef<"div">, "title"> & {
  title: string;
  description?: string;
};
export type QuestionContentProps = React.ComponentProps<typeof Card.Content>;
export type QuestionActionsProps = React.ComponentProps<typeof Card.Footer>;
export type QuestionSubmitProps = Omit<ButtonProps, "type">;
const QuestionContext = React.createContext({ status: "pending" as QuestionStatus, titleId: "" });
function QuestionRoot<Values extends Record<string, unknown>>({
  status = "pending",
  surfaceProps,
  onFormSubmit,
  children,
  ...props
}: QuestionProps<Values>) {
  const titleId = React.useId();
  return (
    <QuestionContext.Provider value={{ status, titleId }}>
      <Form<Values>
        {...props}
        data-question=""
        data-status={status}
        onFormSubmit={(values, details) => {
          if (status === "pending") onFormSubmit?.(values, details);
        }}
      >
        <Card size="sm" {...surfaceProps}>
          <Fieldset.Root
            disabled={status === "answered"}
            aria-labelledby={titleId}
            className="m-0 flex min-w-0 flex-col gap-(--card-spacing) border-0 p-0"
          >
            {children}
          </Fieldset.Root>
        </Card>
      </Form>
    </QuestionContext.Provider>
  );
}
function QuestionHeader({ title, description, children, ...props }: QuestionHeaderProps) {
  const { status, titleId } = React.useContext(QuestionContext);
  return (
    <Card.Header {...props}>
      <Card.Title id={titleId}>{title}</Card.Title>
      <Card.Action>
        <Status state={status === "answered" ? "completed" : "waiting"} size="sm" variant="clear">
          <Status.Indicator />
          <Status.Label>{status === "answered" ? "已答复" : "待答复"}</Status.Label>
        </Status>
      </Card.Action>
      {description && <Card.Description>{description}</Card.Description>}
      {children}
    </Card.Header>
  );
}
function QuestionSubmit({ children, ...props }: QuestionSubmitProps) {
  return (
    <Button size="sm" {...props} type="submit">
      {children ?? "提交答案"}
    </Button>
  );
}
export const Question = Object.assign(QuestionRoot, {
  Header: QuestionHeader,
  Content: Card.Content,
  Actions: Card.Footer,
  Submit: QuestionSubmit,
});
