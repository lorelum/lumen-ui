import * as React from "react";
import { Combobox as Primitive } from "@base-ui/react/combobox";
import { Combobox } from "../components/combobox";
import { ModelSelectorContext } from "./model-selector/context";
import { filterModel, groupModels, type ModelSelectorModel } from "./model-selector/model";
import {
  ModelSelectorTrigger,
  ModelSelectorValue,
  ModelSelectorContent,
  ModelSelectorSearch,
  ModelSelectorList,
  ModelSelectorItem,
  ModelSelectorEmpty,
  ModelSelectorStatus,
  ModelSelectorHeader,
  ModelSelectorFooter,
} from "./model-selector/parts";

export type { ModelSelectorModel, ModelSelectorProvider } from "./model-selector/model";
export type {
  ModelSelectorTriggerProps,
  ModelSelectorValueProps,
  ModelSelectorContentProps,
  ModelSelectorSearchProps,
  ModelSelectorListProps,
  ModelSelectorItemProps,
  ModelSelectorEmptyProps,
  ModelSelectorStatusProps,
  ModelSelectorHeaderProps,
  ModelSelectorFooterProps,
} from "./model-selector/parts";
export type ModelSelectorProps<Model extends ModelSelectorModel> = Omit<
  Primitive.Root.Props<Model, false>,
  | "items"
  | "filteredItems"
  | "multiple"
  | "itemToStringLabel"
  | "itemToStringValue"
  | "isItemEqualToValue"
> & {
  items: readonly Model[];
  groupByProvider?: boolean;
  loading?: boolean;
};
function ModelSelectorRoot<Model extends ModelSelectorModel>({
  items,
  groupByProvider = false,
  loading = false,
  filter = filterModel,
  children,
  ...props
}: ModelSelectorProps<Model>) {
  const collection = React.useMemo(
    () => (groupByProvider ? groupModels(items) : items),
    [items, groupByProvider],
  );
  return (
    <ModelSelectorContext.Provider value={{ items, groupByProvider, loading }}>
      <Combobox<Model>
        {...props}
        items={collection}
        filter={filter}
        itemToStringLabel={(item) => item.name}
        itemToStringValue={(item) => item.id}
        isItemEqualToValue={(a, b) => a.id === b.id}
      >
        {children === undefined ? (
          <>
            <ModelSelectorTrigger />
            <ModelSelectorContent />
          </>
        ) : (
          children
        )}
      </Combobox>
    </ModelSelectorContext.Provider>
  );
}
export const ModelSelector = Object.assign(ModelSelectorRoot, {
  Trigger: ModelSelectorTrigger,
  Value: ModelSelectorValue,
  Content: ModelSelectorContent,
  Search: ModelSelectorSearch,
  List: ModelSelectorList,
  Item: ModelSelectorItem,
  Empty: ModelSelectorEmpty,
  Status: ModelSelectorStatus,
  Header: ModelSelectorHeader,
  Footer: ModelSelectorFooter,
});
