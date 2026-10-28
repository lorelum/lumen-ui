import { Fragment, useState } from "react";
import { SlashIcon, FolderIcon } from "lucide-react";
import { Breadcrumb } from "@lorelum/lumen-ui/components/breadcrumb";
import { Button } from "@lorelum/lumen-ui/components/button";

const path = ["Library", "Brand", "Assets"];
export default function BreadcrumbSeparator() {
  const [depth, setDepth] = useState(2);
  return (
    <div className="flex flex-col items-start gap-4">
      <Breadcrumb aria-label="素材目录">
        <Breadcrumb.List>
          {path.slice(0, depth + 1).map((name, index) => (
            <Fragment key={name}>
              {index > 0 && (
                <Breadcrumb.Separator>
                  <SlashIcon />
                </Breadcrumb.Separator>
              )}
              <Breadcrumb.Item>
                {index === depth ? (
                  <Breadcrumb.Page>
                    <FolderIcon aria-hidden="true" />
                    {name}
                  </Breadcrumb.Page>
                ) : (
                  <Breadcrumb.Link
                    href={`#${name}`}
                    onClick={(event) => {
                      event.preventDefault();
                      setDepth(index);
                    }}
                  >
                    {name}
                  </Breadcrumb.Link>
                )}
              </Breadcrumb.Item>
            </Fragment>
          ))}
        </Breadcrumb.List>
      </Breadcrumb>
      {depth < 2 && (
        <Button size="sm" variant="flat" color="default" onClick={() => setDepth(depth + 1)}>
          打开 {path[depth + 1]}
        </Button>
      )}
    </div>
  );
}
