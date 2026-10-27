"use client";

import { Accordion } from "@lorelum/lumen-ui/components/accordion";
import { Input } from "@lorelum/lumen-ui/components/input";

export default function AccordionKeepMounted() {
  return (
    <Accordion defaultValue={["note"]} className="max-w-md">
      <Accordion.Item value="note">
        <Accordion.Header>
          <Accordion.Trigger>添加备注</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel keepMounted>
          <label className="grid gap-2">
            <span>备注</span>
            <Input placeholder="输入后收起，再展开" />
          </label>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  );
}
