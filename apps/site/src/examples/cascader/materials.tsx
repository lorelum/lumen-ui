import { Cascader } from "@lorelum/lumen-ui/components/cascader";

const options = [
  {
    value: "design",
    label: "设计",
    children: [
      { value: "system", label: "设计系统" },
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
    <div className="grid w-80 max-w-full gap-5">
      <Cascader options={options} label="Panel" />
      <Cascader options={options} label="Balanced" popupProps={{ material: "balanced" }} />
    </div>
  );
}
