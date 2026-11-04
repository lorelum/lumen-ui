import { Collapsible } from "@base-ui/react/collapsible";
import { useRender } from "@base-ui/react/use-render";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { cn } from "cn";
import { ChevronRight } from "lucide-react";
import { useControlFocus } from "../../components/shared/use-control-focus";
import { useConversationReading } from "./reading-context";
export type DisclosureProps = Omit<Collapsible.Root.Props, "children">;
function DisclosureElement({
  elementProps,
  state,
  render,
  children,
}: {
  elementProps: ComponentPropsWithRef<"div">;
  state: Collapsible.Root.State;
  render: DisclosureProps["render"];
  children: ReactNode;
}) {
  return useRender({ defaultTagName: "div", render, state, props: { ...elementProps, children } });
}
export function Disclosure({
  children,
  render,
  onOpenChange,
  ...props
}: DisclosureProps & {
  children: (state: Collapsible.Root.State) => ReactNode;
}) {
  const { beginReading } = useConversationReading();
  return (
    <Collapsible.Root
      {...props}
      onOpenChange={(open, details) => {
        onOpenChange?.(open, details);
        if (!details.isCanceled && details.reason === "trigger-press") beginReading();
      }}
      render={(elementProps, state) => (
        <DisclosureElement elementProps={elementProps} state={state} render={render}>
          {children(state)}
        </DisclosureElement>
      )}
    />
  );
}
export function DisclosureTrigger({
  children,
  open,
  disabled,
}: {
  children: ReactNode;
  open: boolean;
  disabled: boolean;
}) {
  const focus = useControlFocus({ policy: "button", disabled });
  return (
    <Collapsible.Trigger
      {...focus.focusProps}
      data-slot="disclosure-trigger"
      data-focus-managed=""
      data-lumen-action=""
      className="flex w-full min-w-0 max-w-full flex-1 items-center gap-2 rounded-sm py-1.5 text-start text-sm outline-none transition-colors duration-(--control-motion-duration) ease-(--control-motion-easing) hover:text-foreground data-focus-visible:ring-2 data-focus-visible:ring-ring/50 data-disabled:opacity-50 motion-reduce:transition-none"
    >
      {children}
      <ChevronRight
        aria-hidden="true"
        className={cn(
          "ml-auto size-3.5 shrink-0 text-muted-foreground transition-transform duration-(--control-motion-duration) ease-(--control-motion-easing) motion-reduce:transition-none",
          open && "rotate-90",
        )}
      />
    </Collapsible.Trigger>
  );
}
export const disclosurePanelClassName =
  "h-(--collapsible-panel-height) overflow-visible data-closed:overflow-hidden data-starting-style:overflow-hidden data-ending-style:overflow-hidden transition-[height,opacity] duration-(--control-motion-duration) ease-(--control-motion-easing) data-starting-style:h-0 data-starting-style:opacity-0 data-ending-style:h-0 data-ending-style:opacity-0 motion-reduce:transition-none";
