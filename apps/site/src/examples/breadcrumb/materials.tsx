import { useState } from "react";
import { Breadcrumb } from "@lorelum/lumen-ui/components/breadcrumb";
import { Dropdown } from "@lorelum/lumen-ui/components/dropdown";
import { Button } from "@lorelum/lumen-ui/components/button";

function MaterialPath({ material }: { material: "clear" | "balanced" }) {
  const [inComponent, setInComponent] = useState(true);
  return (
    <div className="flex flex-col items-start gap-2">
      <span className="text-xs text-muted-foreground">
        {material === "clear" ? "Clear" : "Balanced"}
      </span>
      <Breadcrumb>
        <Breadcrumb.List>
          <Breadcrumb.Item>Workspace</Breadcrumb.Item>
          <Breadcrumb.Separator />
          {inComponent && (
            <>
              <Breadcrumb.Item>
                <Dropdown>
                  <Dropdown.Trigger render={<Breadcrumb.Ellipsis material={material} />} />
                  <Dropdown.Content>
                    <Dropdown.Item onClick={() => setInComponent(false)}>Library</Dropdown.Item>
                  </Dropdown.Content>
                </Dropdown>
              </Breadcrumb.Item>
              <Breadcrumb.Separator />
            </>
          )}
          <Breadcrumb.Item>
            <Breadcrumb.Page>{inComponent ? "Components" : "Library"}</Breadcrumb.Page>
          </Breadcrumb.Item>
        </Breadcrumb.List>
      </Breadcrumb>
      {!inComponent && (
        <Button size="sm" variant="flat" color="default" onClick={() => setInComponent(true)}>
          打开 Components
        </Button>
      )}
    </div>
  );
}

export default function BreadcrumbMaterials() {
  return (
    <div className="flex flex-col gap-5">
      <MaterialPath material="clear" />
      <MaterialPath material="balanced" />
    </div>
  );
}
