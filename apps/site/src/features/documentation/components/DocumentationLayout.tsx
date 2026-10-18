import { Outlet } from "@tanstack/react-router";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { source } from "../../../lib/source";
export function DocumentationLayout() {
  return (
    <DocsLayout
      tree={source.pageTree}
      nav={{ title: "Lum UI", url: "/" }}
      links={[
        { text: "示例", url: "/" },
        { text: "组件", url: "/docs/components/button" },
      ]}
      searchToggle={{ enabled: false }}
    >
      <Outlet />
    </DocsLayout>
  );
}
