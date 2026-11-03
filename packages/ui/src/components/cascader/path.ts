export interface CascaderOption {
  value: string;
  label: string;
  disabled?: boolean;
  children?: readonly CascaderOption[];
}

/** Resolve each segment within its parent, so sibling branches may reuse values. */
export function resolvePath(options: readonly CascaderOption[], value: readonly string[]) {
  const path: CascaderOption[] = [];
  let level = options;
  for (const segment of value) {
    const option = level.find((entry) => entry.value === segment);
    if (!option) break;
    path.push(option);
    level = option.children ?? [];
  }
  return path;
}

export function isCompletePath(options: readonly CascaderOption[], value: readonly string[]) {
  const path = resolvePath(options, value);
  return path.length > 0 && path.length === value.length && !path.at(-1)?.children?.length;
}
