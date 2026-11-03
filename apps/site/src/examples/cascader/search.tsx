import { Cascader } from "@lorelum/lumen-ui/components/cascader";

const options = [
  {
    value: "east",
    label: "华东",
    children: [
      {
        value: "zhejiang",
        label: "浙江",
        children: [
          { value: "hangzhou", label: "杭州" },
          { value: "ningbo", label: "宁波" },
        ],
      },
      {
        value: "jiangsu",
        label: "江苏",
        children: [
          { value: "nanjing", label: "南京" },
          { value: "suzhou", label: "苏州" },
        ],
      },
    ],
  },
  {
    value: "south",
    label: "华南",
    children: [
      {
        value: "guangdong",
        label: "广东",
        children: [
          { value: "guangzhou", label: "广州" },
          { value: "shenzhen", label: "深圳" },
        ],
      },
    ],
  },
];

export default function Example() {
  return (
    <Cascader
      className="w-80 max-w-full"
      label="服务地区"
      options={options}
      searchable
      placeholder="选择或搜索地区"
      description="试试搜索“浙江”或“华东 杭州”，再选中一条路径。"
    />
  );
}
