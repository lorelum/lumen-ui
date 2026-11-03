import { useState } from "react";
import { Cascader } from "@lorelum/lumen-ui/components/cascader";

const options = [
  {
    value: "design",
    label: "设计",
    children: [
      {
        value: "system",
        label: "设计系统",
        children: [
          { value: "components", label: "组件" },
          { value: "tokens", label: "设计变量" },
        ],
      },
      { value: "brand", label: "品牌设计" },
    ],
  },
  {
    value: "engineering",
    label: "工程",
    children: [
      { value: "frontend", label: "前端工程" },
      { value: "backend", label: "后端工程" },
    ],
  },
];

export default function Example() {
  const [value, setValue] = useState<string[]>(["design"]);
  return (
    <div className="grid w-80 max-w-full gap-3">
      <Cascader
        options={options}
        label="任意级分类"
        value={value}
        onValueChange={setValue}
        changeOnSelect
        expandTrigger="hover"
        searchable
        description="悬停展开，点击选中；也可以只选“设计”。"
      />
      <output className="text-sm text-muted-foreground" aria-live="polite">
        {value.length ? `已选：${value.join(" / ")}` : "未选择"}
      </output>
    </div>
  );
}
