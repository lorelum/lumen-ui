import { Button } from "@lorelum/lumen-ui/components/button";
import { Popup } from "@lorelum/lumen-ui/components/popup";

export default function PopupBasic() {
  return (
    <Popup>
      <Popup.Trigger render={<Button variant="clear" color="default" />}>项目详情</Popup.Trigger>
      <Popup.Content>
        <Popup.Title>项目详情</Popup.Title>
        <Popup.Description>由设计系统小组维护，用于统一组件与文档规范。</Popup.Description>
        <Popup.Close render={<Button variant="glass" color="default" size="sm" />}>
          知道了
        </Popup.Close>
      </Popup.Content>
    </Popup>
  );
}
