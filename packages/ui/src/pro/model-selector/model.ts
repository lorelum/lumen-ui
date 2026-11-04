import type { ReactNode } from "react";

export interface ModelSelectorProvider {
  id: string;
  name: string;
  icon?: ReactNode;
}
export interface ModelSelectorModel {
  id: string;
  name: string;
  modelId?: string;
  provider: ModelSelectorProvider;
  icon?: ReactNode;
  description?: string;
  keywords?: readonly string[];
  disabledReason?: string;
}
export interface ModelSelectorProviderGroup<Model extends ModelSelectorModel = ModelSelectorModel> {
  provider: ModelSelectorProvider;
  items: Model[];
}
export function groupModels<Model extends ModelSelectorModel>(models: readonly Model[]) {
  const groups = new Map<string, ModelSelectorProviderGroup<Model>>();
  for (const model of models) {
    const group = groups.get(model.provider.id);
    if (group) group.items.push(model);
    else groups.set(model.provider.id, { provider: model.provider, items: [model] });
  }
  return [...groups.values()];
}
export function filterModel(model: ModelSelectorModel, query: string) {
  const text = [
    model.name,
    model.id,
    model.modelId,
    model.provider.id,
    model.provider.name,
    model.description,
    ...(model.keywords ?? []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLocaleLowerCase();
  return query
    .trim()
    .toLocaleLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word));
}
