import { useCallback, useEffect, useMemo, useState } from "react";
import {
  normalizeTableSelection,
  transitionTableSelection,
  type TableSelectionMode,
} from "./selection-state";

export type UseTableSelectionOptions<Key extends string | number> = {
  keys: readonly Key[];
  mode?: TableSelectionMode;
  disabledKeys?: readonly Key[];
  selectedKeys?: readonly Key[];
  defaultSelectedKeys?: readonly Key[];
  onSelectionChange?: (keys: Key[]) => void;
};

export type TableSelection<Key extends string | number> = {
  selectedKeys: Key[];
  isSelected: (key: Key) => boolean;
  isDisabled: (key: Key) => boolean;
  toggle: (key: Key) => void;
  toggleAll: () => void;
  clear: () => void;
  allSelected: boolean;
  indeterminate: boolean;
};

export function useTableSelection<Key extends string | number>({
  keys,
  mode = "multiple",
  disabledKeys = [],
  selectedKeys: controlledSelectedKeys,
  defaultSelectedKeys = [],
  onSelectionChange,
}: UseTableSelectionOptions<Key>): TableSelection<Key> {
  const [internalSelectedKeys, setInternalSelectedKeys] = useState<Key[]>(() => [
    ...defaultSelectedKeys,
  ]);
  const isControlled = controlledSelectedKeys !== undefined;
  const disabledKeySet = useMemo(() => new Set(disabledKeys), [disabledKeys]);
  const keySet = useMemo(() => new Set(keys), [keys]);
  const selected = useMemo(
    () =>
      normalizeTableSelection(controlledSelectedKeys ?? internalSelectedKeys, disabledKeySet, mode),
    [controlledSelectedKeys, disabledKeySet, internalSelectedKeys, mode],
  );
  const selectedKeySet = useMemo(() => new Set(selected), [selected]);
  const selectableKeys = useMemo(
    () => [...new Set(keys)].filter((key) => !disabledKeySet.has(key)),
    [disabledKeySet, keys],
  );

  useEffect(() => {
    if (isControlled) return;

    setInternalSelectedKeys((current) => {
      const next = normalizeTableSelection(current, disabledKeySet, mode);
      return current.length === next.length && current.every((key, index) => key === next[index])
        ? current
        : next;
    });
  }, [disabledKeySet, isControlled, mode]);

  const updateSelection = useCallback(
    (action: Parameters<typeof transitionTableSelection<Key>>[4]) => {
      const next = transitionTableSelection(selected, keys, disabledKeySet, mode, action);
      if (selected.length === next.length && selected.every((key, index) => key === next[index])) {
        return;
      }

      if (!isControlled) setInternalSelectedKeys(next);
      onSelectionChange?.(next);
    },
    [disabledKeySet, isControlled, keys, mode, onSelectionChange, selected],
  );

  const isSelected = useCallback((key: Key) => selectedKeySet.has(key), [selectedKeySet]);
  const isDisabled = useCallback((key: Key) => disabledKeySet.has(key), [disabledKeySet]);
  const toggle = useCallback(
    (key: Key) => {
      if (!keySet.has(key) || disabledKeySet.has(key)) return;
      updateSelection({ type: "toggle", key });
    },
    [disabledKeySet, keySet, updateSelection],
  );
  const toggleAll = useCallback(() => updateSelection({ type: "toggle-all" }), [updateSelection]);
  const clear = useCallback(() => updateSelection({ type: "clear" }), [updateSelection]);

  const selectedOnPage = selectableKeys.filter((key) => selectedKeySet.has(key)).length;
  const allSelected = selectableKeys.length > 0 && selectedOnPage === selectableKeys.length;
  const indeterminate = selectedOnPage > 0 && !allSelected;

  return {
    selectedKeys: selected,
    isSelected,
    isDisabled,
    toggle,
    toggleAll,
    clear,
    allSelected,
    indeterminate,
  };
}
