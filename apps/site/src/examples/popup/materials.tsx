import { Button } from "@lorelum/lumen-ui/components/button";
import { Popup } from "@lorelum/lumen-ui/components/popup";

const materials = ["clear", "balanced", "smoked"] as const;

export default function PopupMaterials() {
  return (
    <div className="flex flex-wrap gap-4">
      {materials.map((material) => (
        <Popup key={material}>
          <Popup.Trigger render={<Button variant="clear" color="default" size="sm" />}>
            {material[0].toUpperCase() + material.slice(1)}
          </Popup.Trigger>
          <Popup.Content material={material}>
            <Popup.Title>{material[0].toUpperCase() + material.slice(1)}</Popup.Title>
            <Popup.Description>
              当前面板使用 {material[0].toUpperCase() + material.slice(1)} 材质。
            </Popup.Description>
          </Popup.Content>
        </Popup>
      ))}
    </div>
  );
}
