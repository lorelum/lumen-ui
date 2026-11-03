import { useState } from "react";
import { Cascader } from "@lorelum/lumen-ui/components/cascader";
import { Button } from "@lorelum/lumen-ui/components/button";

const options = [
  {
    value: "asia",
    label: "亚洲",
    children: [
      {
        value: "china",
        label: "中国",
        children: [
          { value: "hangzhou", label: "杭州" },
          { value: "shanghai", label: "上海" },
        ],
      },
      { value: "japan", label: "日本", children: [{ value: "tokyo", label: "东京" }] },
    ],
  },
  {
    value: "europe",
    label: "欧洲",
    children: [{ value: "france", label: "法国", children: [{ value: "paris", label: "巴黎" }] }],
  },
];

export default function Example() {
  const [value, setValue] = useState<string[]>(["asia", "china", "hangzhou"]);
  const [open, setOpen] = useState(false);
  return (
    <div className="flex w-96 max-w-full flex-col gap-3">
      <Cascader
        options={options}
        label="服务地区"
        value={value}
        onValueChange={setValue}
        open={open}
        onOpenChange={setOpen}
      />
      <div className="flex flex-wrap gap-2">
        <Button
          variant="flat"
          color="default"
          size="sm"
          onClick={() => setValue(["europe", "france", "paris"])}
        >
          切换到巴黎
        </Button>
        <Button variant="flat" color="default" size="sm" onClick={() => setValue([])}>
          重置
        </Button>
      </div>
      <output className="text-sm text-muted-foreground" aria-live="polite">
        {value.length ? value.join(" / ") : "未选择"} · {open ? "展开中" : "已收起"}
      </output>
    </div>
  );
}
