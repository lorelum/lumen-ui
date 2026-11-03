import { Cascader } from "@lorelum/lumen-ui/components/cascader";

const options = [{ value: "product", label: "产品", children: [{ value: "docs", label: "文档" }] }];

export default function Example() {
  return (
    <div className="grid w-80 max-w-full gap-5">
      <Cascader label="Disabled" options={options} defaultValue={["product", "docs"]} disabled />
      <Cascader
        label="Read only"
        options={options}
        defaultValue={["product", "docs"]}
        readOnly
        description="保留路径文本，可聚焦查看；不展开或清空。"
      />
      <Cascader label="暂无分类" options={[]} placeholder="展开查看空状态" />
    </div>
  );
}
