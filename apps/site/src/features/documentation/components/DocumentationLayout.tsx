import { Outlet } from "@tanstack/react-router";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { source } from "../../../lib/source";
export function DocumentationLayout() {
  return (
    <DocsLayout
      tree={source.pageTree}
      nav={{ title: "LumenUI", url: "/" }}
      links={[{ text: "示例", url: "/" }]}
      searchToggle={{ enabled: false }}
    >
      <Outlet />
    </DocsLayout>
  );
}
