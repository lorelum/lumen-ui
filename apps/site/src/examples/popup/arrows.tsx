import { Button } from "@lorelum/lumen-ui/components/button";
import { Popup } from "@lorelum/lumen-ui/components/popup";

export default function PopupArrows() {
  return (
    <div className="flex flex-wrap gap-4">
      <Popup>
        <Popup.Trigger render={<Button variant="clear" color="default" size="sm" />}>
          Default
        </Popup.Trigger>
        <Popup.Content>
          <Popup.Title>Default</Popup.Title>
          <Popup.Description>默认不显示箭头。</Popup.Description>
        </Popup.Content>
      </Popup>
      <Popup>
        <Popup.Trigger render={<Button variant="clear" color="default" size="sm" />}>
          With Arrow
        </Popup.Trigger>
        <Popup.Content showArrow>
          <Popup.Title>With Arrow</Popup.Title>
          <Popup.Description>showArrow 显示指向触发器的材质箭头。</Popup.Description>
        </Popup.Content>
      </Popup>
    </div>
  );
}
