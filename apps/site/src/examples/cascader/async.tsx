import { useEffect, useRef, useState } from "react";
import { Cascader, type CascaderOption } from "@lorelum/lumen-ui/components/cascader";

const children: Record<string, CascaderOption[]> = {
  design: [
    { value: "system", label: "设计系统" },
    { value: "brand", label: "品牌设计" },
  ],
  engineering: [
    { value: "frontend", label: "前端工程" },
    { value: "backend", label: "后端工程" },
  ],
};

export default function Example() {
  const [options, setOptions] = useState<CascaderOption[]>([
    { value: "design", label: "设计", isLeaf: false },
    { value: "engineering", label: "工程", isLeaf: false },
  ]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  return (
    <Cascader
      className="w-80 max-w-full"
      options={options}
      label="按需加载分类"
      description="展开一个分类后加载下级；加载期间可以切换其他分类。"
      onExpand={([key], path) => {
        const node = path.at(-1);
        if (!key || node?.loading || node?.children) return;
        setOptions((current) =>
          current.map((entry) => (entry.value === key ? { ...entry, loading: true } : entry)),
        );
        timers.current.push(
          setTimeout(() => {
            setOptions((current) =>
              current.map((entry) =>
                entry.value === key ? { ...entry, loading: false, children: children[key] } : entry,
              ),
            );
          }, 800),
        );
      }}
    />
  );
}
