import { useSurfaceMaterial } from "./shared/use-surface-material";
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { ChevronDown } from "lucide-react";
import { type MaterialInput } from "../themes";

export type AccordionProps<Value = string> = Omit<
  AccordionPrimitive.Root.Props<Value>,
  "orientation" | "loopFocus"
> & {
  variant?: "default" | "plain";
  material?: MaterialInput;
};
export type AccordionItemProps = AccordionPrimitive.Item.Props;
export type AccordionHeaderProps = AccordionPrimitive.Header.Props;
export type AccordionTriggerProps = AccordionPrimitive.Trigger.Props;
export type AccordionPanelProps = AccordionPrimitive.Panel.Props;

const neutralPanel = {
  preset: "panel",
  tint: "var(--card)",
  foreground: "var(--card-foreground)",
  edgeTintStrength: 0,
} satisfies MaterialInput;

function AccordionRoot<Value = string>({
  variant = "default",
  material,
  className,
  style,
  value,
  defaultValue,
  ...props
}: AccordionProps<Value>) {
  const selectedMaterial = material ?? (variant === "plain" ? undefined : neutralPanel);
  const {
    className: surfaceClassName,
    style: surfaceStyle,
    ...surface
  } = useSurfaceMaterial(selectedMaterial, {
    shadow: selectedMaterial ? "sm" : "none",
    interactive: false,
  });
  return (
    <AccordionPrimitive.Root<Value>
      {...mergeProps<"div">(surface, props)}
      value={value}
      defaultValue={defaultValue}
      data-slot="accordion"
      data-variant={variant}
      className={(state) =>
        cn(
          "w-full min-w-0 rounded-xl",
          surfaceClassName,
          typeof className === "function" ? className(state) : className,
        )
      }
      style={(state) => ({
        ...surfaceStyle,
        ...(typeof style === "function" ? style(state) : style),
      })}
    />
  );
}

function AccordionItem({ className, ...props }: AccordionItemProps) {
  return (
    <AccordionPrimitive.Item
      {...props}
      data-slot="accordion-item"
      className={(state) =>
        cn(
          "group/accordion-item relative after:pointer-events-none after:absolute after:inset-x-4 after:bottom-0 after:h-px after:bg-separator last:after:hidden",
          typeof className === "function" ? className(state) : className,
        )
      }
    />
  );
}

function AccordionHeader({ className, ...props }: AccordionHeaderProps) {
  return (
    <AccordionPrimitive.Header
      {...props}
      data-slot="accordion-header"
      className={(state) =>
        cn("m-0 flex", typeof className === "function" ? className(state) : className)
      }
    />
  );
}

function AccordionTrigger({ children, className, ...props }: AccordionTriggerProps) {
  return (
    <AccordionPrimitive.Trigger
      {...props}
      data-slot="accordion-trigger"
      data-lumen-action=""
      className={(state) =>
        cn(
          "group/accordion-trigger flex w-full items-center gap-3 px-4 py-4 text-start text-sm font-medium outline-none transition-colors hover:bg-accent/40 group-first/accordion-item:rounded-t-xl group-last/accordion-item:[&:not([data-panel-open])]:rounded-b-xl focus-visible:ring-2 focus-visible:ring-ring/50 data-disabled:opacity-50 motion-reduce:transition-none",
          typeof className === "function" ? className(state) : className,
        )
      }
    >
      <span className="min-w-0 flex-1">{children}</span>
      <ChevronDown
        aria-hidden="true"
        className="size-4 shrink-0 opacity-60 transition-transform duration-200 group-data-panel-open/accordion-trigger:rotate-180 motion-reduce:transition-none"
      />
    </AccordionPrimitive.Trigger>
  );
}

function AccordionPanel({ children, className, ...props }: AccordionPanelProps) {
  return (
    <AccordionPrimitive.Panel
      {...props}
      data-slot="accordion-panel"
      className={(state) =>
        cn(
          "h-(--accordion-panel-height) overflow-hidden text-sm leading-relaxed transition-[height,opacity] duration-200 ease-out data-starting-style:h-0 data-starting-style:opacity-0 data-ending-style:h-0 data-ending-style:opacity-0 motion-reduce:transition-none",
          typeof className === "function" ? className(state) : className,
        )
      }
    >
      <div className="px-4 pb-4">{children}</div>
    </AccordionPrimitive.Panel>
  );
}

export const Accordion = /* @__PURE__ */ Object.assign(AccordionRoot, {
  Item: AccordionItem,
  Header: AccordionHeader,
  Trigger: AccordionTrigger,
  Panel: AccordionPanel,
});
