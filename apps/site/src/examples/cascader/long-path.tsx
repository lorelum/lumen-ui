import { Cascader } from "@lorelum/lumen-ui/components/cascader";

const options = [
  {
    value: "workspace",
    label: "团队工作空间",
    children: [
      {
        value: "engineering",
        label: "工程与基础设施",
        children: [
          {
            value: "guides",
            label: "开发规范与协作指南",
            children: [{ value: "release", label: "生产发布与回滚流程" }],
          },
        ],
      },
    ],
  },
];

export default function Example() {
  return (
    <Cascader
      className="w-96 max-w-full"
      options={options}
      label="所属目录"
      defaultValue={["workspace", "engineering", "guides", "release"]}
    />
  );
}
