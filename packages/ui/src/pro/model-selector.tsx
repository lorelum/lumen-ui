import { Combobox as Primitive } from "@base-ui/react/combobox";
import { ChevronDown, Search } from "lucide-react";
import { cn } from "cn";
import { Button } from "../components/button";
import { Combobox, type ComboboxContentProps } from "../components/combobox";

export type ModelSelectorProps<Value> = Primitive.Root.Props<Value, false>;
export type ModelSelectorTriggerProps = Primitive.Trigger.Props;
export type ModelSelectorContentProps = ComboboxContentProps;
export type ModelSelectorSearchProps = Primitive.Input.Props;
export type ModelSelectorListProps = Primitive.List.Props;
export type ModelSelectorItemProps = Primitive.Item.Props;
export type ModelSelectorGroupProps = Primitive.Group.Props;
export type ModelSelectorGroupLabelProps = Primitive.GroupLabel.Props;
export type ModelSelectorCollectionProps = Primitive.Collection.Props;
export type ModelSelectorValueProps = Primitive.Value.Props;
export type ModelSelectorEmptyProps = Primitive.Empty.Props;

function ModelSelectorRoot<Value>(props: ModelSelectorProps<Value>) {
  return <Combobox {...props} />;
}
function ModelSelectorTrigger({ children, ...props }: ModelSelectorTriggerProps) {
  return (
    <Primitive.Trigger
      data-lumen-action=""
      aria-label="选择模型"
      render={<Button variant="glass" color="default" size="sm" />}
      {...props}
    >
      {children ?? "选择模型"}
      <ChevronDown data-icon="inline-end" aria-hidden="true" />
    </Primitive.Trigger>
  );
}
function ModelSelectorContent({ className, ...props }: ModelSelectorContentProps) {
  const base = "w-80 max-w-[calc(100vw-2rem)]";
  return (
    <Combobox.Content
      {...props}
      className={
        typeof className === "function"
          ? (state) => cn(base, className(state))
          : cn(base, className)
      }
    />
  );
}
function ModelSelectorSearch({
  "aria-label": label = "搜索模型",
  placeholder = "搜索模型…",
  ...props
}: ModelSelectorSearchProps) {
  return (
    <div className="p-2">
      <Combobox.Control size="sm">
        <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        <Combobox.Input {...props} aria-label={label} placeholder={placeholder} />
      </Combobox.Control>
    </div>
  );
}
function ModelSelectorEmpty({ children = "没有匹配的模型", ...props }: ModelSelectorEmptyProps) {
  return <Combobox.Empty {...props}>{children}</Combobox.Empty>;
}
export const ModelSelector = Object.assign(ModelSelectorRoot, {
  Trigger: ModelSelectorTrigger,
  Content: ModelSelectorContent,
  Search: ModelSelectorSearch,
  List: Combobox.List,
  Item: Combobox.Item,
  Group: Combobox.Group,
  GroupLabel: Combobox.GroupLabel,
  Collection: Combobox.Collection,
  Value: Combobox.Value,
  Empty: ModelSelectorEmpty,
});
