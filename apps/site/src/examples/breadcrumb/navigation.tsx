import { Fragment, useState } from "react";
import { FolderIcon, FileTextIcon, HomeIcon } from "lucide-react";
import { Breadcrumb } from "@lorelum/lumen-ui/components/breadcrumb";
import { Button } from "@lorelum/lumen-ui/components/button";

const path = ["Workspace", "Design", "Components", "Button"];

export default function BreadcrumbNavigation() {
  const [depth, setDepth] = useState(3);
  return (
    <div className="flex w-full max-w-lg flex-col gap-5">
      <Breadcrumb aria-label="项目目录">
        <Breadcrumb.List>
          {path.slice(0, depth + 1).map((name, index) => (
            <Fragment key={name}>
              {index > 0 && <Breadcrumb.Separator />}
              <Breadcrumb.Item>
                {index === depth ? (
                  <Breadcrumb.Page>{name}</Breadcrumb.Page>
                ) : (
                  <Breadcrumb.Link
                    render={<button type="button" />}
                    onClick={() => setDepth(index)}
                  >
                    {index === 0 && <HomeIcon aria-hidden="true" />}
                    {name}
                  </Breadcrumb.Link>
                )}
              </Breadcrumb.Item>
            </Fragment>
          ))}
        </Breadcrumb.List>
      </Breadcrumb>
      {depth < path.length - 1 ? (
        <Button variant="glass" color="default" onClick={() => setDepth(depth + 1)}>
          <FolderIcon aria-hidden="true" />
          打开 {path[depth + 1]}
        </Button>
      ) : (
        <p className="m-0 flex items-center gap-2 text-sm text-muted-foreground">
          <FileTextIcon className="size-4" aria-hidden="true" />
          Button 组件规范
        </p>
      )}
    </div>
  );
}
