export type TableSelectionMode = "single" | "multiple";

export type TableSelectionAction<Key extends string | number> =
  | { type: "toggle"; key: Key }
  | { type: "toggle-all" }
  | { type: "clear" };

export function normalizeTableSelection<Key extends string | number>(
  selectedKeys: readonly Key[],
  disabledKeys: ReadonlySet<Key>,
  mode: TableSelectionMode,
): Key[] {
  const uniqueKeys = [...new Set(selectedKeys)].filter((key) => !disabledKeys.has(key));
  return mode === "single" ? uniqueKeys.slice(0, 1) : uniqueKeys;
}

export function transitionTableSelection<Key extends string | number>(
  selectedKeys: readonly Key[],
  keys: readonly Key[],
  disabledKeys: ReadonlySet<Key>,
  mode: TableSelectionMode,
  action: TableSelectionAction<Key>,
): Key[] {
  const selected = normalizeTableSelection(selectedKeys, disabledKeys, mode);

  if (action.type === "clear") return [];

  const selectableKeys = [...new Set(keys)].filter((key) => !disabledKeys.has(key));

  if (action.type === "toggle") {
    if (!selectableKeys.includes(action.key)) return selected;

    if (mode === "single") {
      return selected[0] === action.key ? [] : [action.key];
    }

    return selected.includes(action.key)
      ? selected.filter((key) => key !== action.key)
      : [...selected, action.key];
  }

  if (mode === "single" || selectableKeys.length === 0) return selected;

  const allSelected = selectableKeys.every((key) => selected.includes(key));
  if (allSelected) {
    const currentPageKeys = new Set(selectableKeys);
    return selected.filter((key) => !currentPageKeys.has(key));
  }

  const next = [...selected];
  for (const key of selectableKeys) {
    if (!next.includes(key)) next.push(key);
  }
  return next;
}
