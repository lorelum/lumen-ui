import { Fragment, useState } from "react";
import { Breadcrumb } from "@lorelum/lumen-ui/components/breadcrumb";
import { Dropdown } from "@lorelum/lumen-ui/components/dropdown";
import { Button } from "@lorelum/lumen-ui/components/button";

const path = ["Workspace", "Projects", "LumenUI", "Design", "Components", "Button"];

export default function BreadcrumbCollapsed() {
  const [depth, setDepth] = useState(5);
  const visible =
    depth > 3 ? [0, depth - 1, depth] : Array.from({ length: depth + 1 }, (_, index) => index);
  return (
    <div className="flex w-full max-w-lg flex-col items-start gap-4">
      <Breadcrumb aria-label="设计文件路径">
        <Breadcrumb.List>
          {visible.map((index, position) => (
            <Fragment key={index}>
              {position > 0 && <Breadcrumb.Separator />}
              {position === 1 && depth > 3 && (
                <>
                  <Breadcrumb.Item>
                    <Dropdown>
                      <Dropdown.Trigger render={<Breadcrumb.Ellipsis />} />
                      <Dropdown.Content>
                        <Dropdown.Group>
                          <Dropdown.Label>上级目录</Dropdown.Label>
                          {path.slice(1, depth - 1).map((name, hiddenIndex) => (
                            <Dropdown.Item key={name} onClick={() => setDepth(hiddenIndex + 1)}>
                              {name}
                            </Dropdown.Item>
                          ))}
                        </Dropdown.Group>
                      </Dropdown.Content>
                    </Dropdown>
                  </Breadcrumb.Item>
                  <Breadcrumb.Separator />
                </>
              )}
              <Breadcrumb.Item>
                {index === depth ? (
                  <Breadcrumb.Page>{path[index]}</Breadcrumb.Page>
                ) : (
                  <Breadcrumb.Link
                    href={`#level-${index}`}
                    onClick={(event) => {
                      event.preventDefault();
                      setDepth(index);
                    }}
                  >
                    {path[index]}
                  </Breadcrumb.Link>
                )}
              </Breadcrumb.Item>
            </Fragment>
          ))}
        </Breadcrumb.List>
      </Breadcrumb>
      {depth < path.length - 1 && (
        <Button size="sm" variant="flat" color="default" onClick={() => setDepth(depth + 1)}>
          打开 {path[depth + 1]}
        </Button>
      )}
    </div>
  );
}
