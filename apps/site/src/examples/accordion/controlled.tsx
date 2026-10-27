"use client";

import { useState } from "react";
import { Accordion } from "@lorelum/lumen-ui/components/accordion";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function AccordionControlled() {
  const [value, setValue] = useState<string[]>(["general"]);
  const [disabled, setDisabled] = useState(false);
  return (
    <div className="w-full max-w-md space-y-4">
      <div className="flex flex-wrap gap-2">
        <Button
          variant="flat"
          color="default"
          size="sm"
          disabled={disabled}
          onClick={() => setValue(["general", "sharing"])}
        >
          展开可用项
        </Button>
        <Button
          variant="flat"
          color="default"
          size="sm"
          disabled={disabled}
          onClick={() => setValue([])}
        >
          全部收起
        </Button>
        <Button variant="flat" color="default" size="sm" onClick={() => setDisabled(!disabled)}>
          {disabled ? "启用交互" : "禁用整组"}
        </Button>
      </div>
      <Accordion multiple value={value} onValueChange={setValue} disabled={disabled}>
        <Accordion.Item value="general">
          <Accordion.Header>
            <Accordion.Trigger>常规设置</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>项目名称、描述与默认语言。</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="sharing">
          <Accordion.Header>
            <Accordion.Trigger>分享设置</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>链接有效期与协作者访问范围。</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="billing" disabled>
          <Accordion.Header>
            <Accordion.Trigger>账单设置 · 仅管理员</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>管理订阅与付款方式。</Accordion.Panel>
        </Accordion.Item>
      </Accordion>
      <p className="text-sm text-muted-foreground" aria-live="polite">
        已展开 {value.length} 项{disabled ? "，整组已禁用" : ""}
      </p>
    </div>
  );
}
