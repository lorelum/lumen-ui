import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Popup } from "@lorelum/lumen-ui/components/popup";

export default function PopupControlled() {
  const [open, setOpen] = useState(false);

  return (
    <Popup open={open} onOpenChange={setOpen}>
      <Popup.Trigger render={<Button variant="clear" color="default" />}>
        {open ? "关闭详情" : "打开详情"}
      </Popup.Trigger>
      <Popup.Content>
        <Popup.Title>受控面板</Popup.Title>
        <Popup.Description>面板状态由外部 open 状态管理。</Popup.Description>
        <Popup.Close render={<Button type="button" size="sm" />}>关闭</Popup.Close>
      </Popup.Content>
    </Popup>
  );
}
