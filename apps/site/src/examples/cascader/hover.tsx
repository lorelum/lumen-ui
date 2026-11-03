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
  return (
    <Cascader
      className="w-80 max-w-full"
      options={options}
      label="知识分类"
      expandTrigger="hover"
      description="悬停浏览下级，点击末级分类完成选择。"
    />
  );
}
