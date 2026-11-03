export interface CascaderOption {
  value: string;
  label: string;
  disabled?: boolean;
  /** A branch whose children have not been loaded declares isLeaf: false. */
  isLeaf?: boolean;
  loading?: boolean;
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

export function isLeafOption(option: CascaderOption) {
  return option.isLeaf !== false && !option.loading && !option.children?.length;
}

export function isCompletePath(
  options: readonly CascaderOption[],
  value: readonly string[],
  changeOnSelect = false,
) {
  const path = resolvePath(options, value);
  return (
    path.length > 0 &&
    path.length === value.length &&
    (changeOnSelect || isLeafOption(path.at(-1)!))
  );
}

/** Search loaded label paths, retaining ancestor disability and sibling-local values. */
export function searchPaths(
  options: readonly CascaderOption[],
  query: string,
  changeOnSelect = false,
) {
  const words = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  const results: CascaderOption[][] = [];
  if (!words.length) return results;
  const visit = (level: readonly CascaderOption[], ancestors: CascaderOption[]) => {
    for (const option of level) {
      if (option.disabled) continue;
      const path = [...ancestors, option];
      const label = path
        .map((entry) => entry.label)
        .join(" / ")
        .toLocaleLowerCase();
      if ((changeOnSelect || isLeafOption(option)) && words.every((word) => label.includes(word)))
        results.push(path);
      if (option.children) visit(option.children, path);
    }
  };
  visit(options, []);
  return results;
}
