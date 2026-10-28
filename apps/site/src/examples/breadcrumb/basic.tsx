import { useState } from "react";
import { Breadcrumb } from "@lorelum/lumen-ui/components/breadcrumb";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function BreadcrumbBasic() {
  const [inComponent, setInComponent] = useState(true);
  return (
    <div className="flex flex-col items-start gap-3">
      <Breadcrumb>
        <Breadcrumb.List>
          <Breadcrumb.Item>
            {inComponent ? (
              <Breadcrumb.Link
                href="#components"
                onClick={(event) => {
                  event.preventDefault();
                  setInComponent(false);
                }}
              >
                Components
              </Breadcrumb.Link>
            ) : (
              <Breadcrumb.Page>Components</Breadcrumb.Page>
            )}
          </Breadcrumb.Item>
          {inComponent && (
            <>
              <Breadcrumb.Separator />
              <Breadcrumb.Item>
                <Breadcrumb.Page>Button</Breadcrumb.Page>
              </Breadcrumb.Item>
            </>
          )}
        </Breadcrumb.List>
      </Breadcrumb>
      {!inComponent && (
        <Button size="sm" variant="flat" color="default" onClick={() => setInComponent(true)}>
          打开 Button
        </Button>
      )}
    </div>
  );
}
