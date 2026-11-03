import { useState } from "react";
import { Cascader } from "@lorelum/lumen-ui/components/cascader";
import { Form } from "@lorelum/lumen-ui/components/form";
import { Button } from "@lorelum/lumen-ui/components/button";

const options = [
  {
    value: "platform",
    label: "平台",
    children: [
      { value: "identity", label: "身份服务" },
      { value: "storage", label: "存储服务" },
    ],
  },
  {
    value: "app",
    label: "应用",
    children: [
      { value: "web", label: "Web 应用" },
      { value: "desktop", label: "桌面应用" },
    ],
  },
];

export default function Example() {
  const [saved, setSaved] = useState("");
  return (
    <Form
      className="w-96 max-w-full gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(String(new FormData(event.currentTarget).get("category") ?? ""));
      }}
    >
      <Cascader
        options={options}
        label="工单分类"
        name="category"
        required
        description="选择末级分类后提交。"
        onValueChange={() => setSaved("")}
      />
      <Button type="submit" size="sm" className="self-start">
        提交工单
      </Button>
      <output className="text-sm text-muted-foreground" aria-live="polite">
        {saved ? `提交路径：${saved}` : "可先尝试空值提交。"}
      </output>
    </Form>
  );
}
