import { Cascader } from "@lorelum/lumen-ui/components/cascader";

const options = [
  {
    value: "design",
    label: "设计",
    children: [
      {
        value: "web",
        label: "Web",
        children: [
          { value: "components", label: "组件设计" },
          { value: "layouts", label: "页面布局" },
        ],
      },
      {
        value: "mobile",
        label: "移动端",
        children: [
          { value: "ios", label: "iOS" },
          { value: "android", label: "Android" },
        ],
      },
    ],
  },
  {
    value: "engineering",
    label: "工程",
    children: [
      { value: "frontend", label: "前端" },
      { value: "backend", label: "后端" },
      { value: "legacy", label: "旧平台（停用）", disabled: true },
    ],
  },
];

export default function Example() {
  return (
    <Cascader
      className="w-80 max-w-full"
      label="知识分类"
      placeholder="选择所属分类"
      options={options}
    />
  );
}
