import * as React from "react";
import { Combobox as Primitive } from "@base-ui/react/combobox";
import { Box, ChevronDown, Search } from "lucide-react";
import { cn } from "cn";
import { Button, type ButtonProps } from "../../components/button";
import { Combobox, type ComboboxContentProps } from "../../components/combobox";
import { Spinner } from "../../components/spinner";
import { useModelSelector } from "./context";
import type { ModelSelectorModel, ModelSelectorProviderGroup } from "./model";

function classes<State>(
  base: string,
  value: string | ((state: State) => string | undefined) | undefined,
) {
  return typeof value === "function" ? (state: State) => cn(base, value(state)) : cn(base, value);
}
function ModelIcon({ model }: { model: ModelSelectorModel }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-4 shrink-0 items-center justify-center [&_svg]:size-4"
    >
      {model.icon ?? model.provider.icon ?? <Box />}
    </span>
  );
}
export type ModelSelectorTriggerProps = Primitive.Trigger.Props &
  Pick<ButtonProps, "variant" | "color" | "size" | "material">;
export function ModelSelectorTrigger({
  children,
  variant = "clear",
  color = "default",
  size = "sm",
  material,
  ...props
}: ModelSelectorTriggerProps) {
  return (
    <Primitive.Trigger
      data-lumen-action=""
      render={<Button variant={variant} color={color} size={size} material={material} />}
      {...props}
    >
      {children === undefined ? (
        <>
          <span className="sr-only">选择模型：</span>
          <ModelSelectorValue />
        </>
      ) : (
        children
      )}
      <ChevronDown data-icon="inline-end" aria-hidden="true" />
    </Primitive.Trigger>
  );
}
export type ModelSelectorValueProps<Model extends ModelSelectorModel = ModelSelectorModel> = {
  placeholder?: React.ReactNode;
  children?: React.ReactNode | ((model: Model | null) => React.ReactNode);
};
export function ModelSelectorValue<Model extends ModelSelectorModel = ModelSelectorModel>({
  placeholder = "选择模型",
  children,
}: ModelSelectorValueProps<Model>) {
  const context = useModelSelector();
  return (
    <Primitive.Value>
      {(selected: Model | null) => {
        const model = selected
          ? (context.items.find((item) => item.id === selected.id) ?? selected)
          : null;
        if (children !== undefined)
          return typeof children === "function" ? children(model as Model | null) : children;
        if (!model) return placeholder;
        const missing = !context.loading && !context.items.some((item) => item.id === model.id);
        const unavailable = model.disabledReason || (missing ? "目录中不可用" : undefined);
        return (
          <span
            className="inline-flex min-w-0 items-center gap-1.5"
            title={`${model.name} · ${model.provider.name}${unavailable ? ` · ${unavailable}` : ""}`}
          >
            <ModelIcon model={model} />
            <span className="max-w-48 truncate">{model.name}</span>
            {unavailable && <span className="text-xs text-muted-foreground">不可用</span>}
            <span className="sr-only">
              ，{model.provider.name}
              {unavailable ? `，${unavailable}` : ""}
            </span>
          </span>
        );
      }}
    </Primitive.Value>
  );
}
export type ModelSelectorContentProps = ComboboxContentProps;
export function ModelSelectorContent({ className, children, ...props }: ModelSelectorContentProps) {
  return (
    <Combobox.Content {...props} className={classes("w-96 max-w-[calc(100vw-2rem)]", className)}>
      {children === undefined ? (
        <>
          <ModelSelectorSearch />
          <ModelSelectorStatus />
          <ModelSelectorEmpty />
          <ModelSelectorList />
        </>
      ) : (
        children
      )}
    </Combobox.Content>
  );
}
export type ModelSelectorSearchProps = Primitive.Input.Props;
export function ModelSelectorSearch({
  "aria-label": label = "搜索模型或提供方",
  placeholder = "搜索模型或提供方…",
  ...props
}: ModelSelectorSearchProps) {
  return (
    <div className="p-2">
      <Combobox.Control size="sm" variant="flat">
        <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        <Combobox.Input {...props} aria-label={label} placeholder={placeholder} />
      </Combobox.Control>
    </div>
  );
}
export type ModelSelectorItemProps<Model extends ModelSelectorModel = ModelSelectorModel> = Omit<
  Primitive.Item.Props,
  "value" | "disabled"
> & { model: Model };
export function ModelSelectorItem<Model extends ModelSelectorModel>({
  model,
  children,
  ...props
}: ModelSelectorItemProps<Model>) {
  const labelId = React.useId();
  const descriptionId = React.useId();
  const { groupByProvider } = useModelSelector();
  const description = [groupByProvider ? null : model.provider.name, model.modelId ?? model.id]
    .filter(Boolean)
    .join(" · ");
  return (
    <Combobox.Item
      {...props}
      value={model}
      disabled={Boolean(model.disabledReason)}
      aria-labelledby={children === undefined ? labelId : props["aria-labelledby"]}
      aria-describedby={children === undefined ? descriptionId : props["aria-describedby"]}
    >
      {children === undefined ? (
        <>
          <ModelIcon model={model} />
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span id={labelId} className="truncate">
              {model.name}
            </span>
            <span
              id={descriptionId}
              className="flex min-w-0 flex-col text-xs text-muted-foreground"
            >
              <span className="truncate" title={description}>
                {description}
              </span>
              {model.disabledReason ? (
                <span>{model.disabledReason}</span>
              ) : model.description ? (
                <span>{model.description}</span>
              ) : null}
            </span>
          </span>
        </>
      ) : (
        children
      )}
    </Combobox.Item>
  );
}
export type ModelSelectorListProps<Model extends ModelSelectorModel = ModelSelectorModel> = Omit<
  Primitive.List.Props,
  "children"
> & { children?: React.ReactNode | ((model: Model) => React.ReactNode) };
export function ModelSelectorList<Model extends ModelSelectorModel = ModelSelectorModel>({
  children,
  ...props
}: ModelSelectorListProps<Model>) {
  const { groupByProvider } = useModelSelector();
  const renderModel = (model: Model) =>
    typeof children === "function" ? (
      children(model)
    ) : (
      <ModelSelectorItem key={model.id} model={model} />
    );
  return (
    <Combobox.List {...props}>
      {children !== undefined && typeof children !== "function"
        ? children
        : (item: Model | ModelSelectorProviderGroup<Model>) => {
            if (groupByProvider) {
              const group = item as ModelSelectorProviderGroup<Model>;
              return (
                <Combobox.Group key={group.provider.id} items={group.items}>
                  <Combobox.GroupLabel>{group.provider.name}</Combobox.GroupLabel>
                  <Combobox.Collection>
                    {(model: Model) => (
                      <React.Fragment key={model.id}>{renderModel(model)}</React.Fragment>
                    )}
                  </Combobox.Collection>
                </Combobox.Group>
              );
            }
            const model = item as Model;
            return <React.Fragment key={model.id}>{renderModel(model)}</React.Fragment>;
          }}
    </Combobox.List>
  );
}
export type ModelSelectorEmptyProps = Primitive.Empty.Props;
export function ModelSelectorEmpty({
  children = "没有匹配的模型，请尝试其他名称或提供方。",
  ...props
}: ModelSelectorEmptyProps) {
  const { loading } = useModelSelector();
  return <Combobox.Empty {...props}>{loading ? null : children}</Combobox.Empty>;
}
export type ModelSelectorStatusProps = Primitive.Status.Props;
export function ModelSelectorStatus({ children, ...props }: ModelSelectorStatusProps) {
  const { loading } = useModelSelector();
  return (
    <Combobox.Status {...props}>
      {children === undefined && loading ? (
        <span className="flex items-center gap-2">
          <Spinner size="sm" label={null} />
          正在加载模型…
        </span>
      ) : (
        children
      )}
    </Combobox.Status>
  );
}
export type ModelSelectorHeaderProps = React.ComponentPropsWithRef<"div">;
export type ModelSelectorFooterProps = React.ComponentPropsWithRef<"div">;
export function ModelSelectorHeader({ className, ...props }: ModelSelectorHeaderProps) {
  return (
    <div
      {...props}
      className={cn("flex items-center justify-between gap-2 px-3 pt-3 pb-1 text-sm", className)}
    />
  );
}
export function ModelSelectorFooter({ className, ...props }: ModelSelectorFooterProps) {
  return (
    <div
      {...props}
      className={cn(
        "flex items-center justify-between gap-2 px-3 py-2 text-xs text-muted-foreground",
        className,
      )}
    />
  );
}
