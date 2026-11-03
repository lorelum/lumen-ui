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
const value = ["workspace", "engineering", "guides", "release"];

export default function Example() {
  return (
    <div className="grid w-96 max-w-full gap-5">
      <Cascader
        options={options}
        defaultValue={value}
        label="Glass · 完整路径"
        description="输入区可横向查看长文本；展开后可横向滚动各级。"
      />
      <Cascader
        options={options}
        label="Flat · 紧凑表单"
        inputProps={{ variant: "flat", size: "sm" }}
        clearable={false}
      />
      <Cascader
        options={options}
        label="Balanced · 较轻面板"
        popupProps={{ material: "balanced", side: "top", align: "start" }}
      />
    </div>
  );
}
