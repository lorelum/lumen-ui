import { lazy, Suspense } from "react";
import {
  CodeBlockTab,
  CodeBlockTabs,
  CodeBlockTabsList,
  CodeBlockTabsTrigger,
} from "fumadocs-ui/components/codeblock";
import { packageManagers, type PackageManager } from "./commands";

const Code = lazy(() => import("../components/ExampleCodeBlock"));

export function PackageCommands({ command }: { command: (manager: PackageManager) => string }) {
  return (
    <CodeBlockTabs defaultValue="bun" groupId="installation-package-manager">
      <CodeBlockTabsList aria-label="包管理器">
        {packageManagers.map((manager) => (
          <CodeBlockTabsTrigger key={manager} value={manager}>
            {manager}
          </CodeBlockTabsTrigger>
        ))}
      </CodeBlockTabsList>
      {packageManagers.map((manager) => (
        <CodeBlockTab key={manager} value={manager}>
          <Suspense fallback={<p className="px-4 py-3 text-sm">正在加载命令…</p>}>
            <Code
              code={command(manager)}
              lang="bash"
              codeblock={{ "aria-label": `${manager} 安装命令` }}
            />
          </Suspense>
        </CodeBlockTab>
      ))}
    </CodeBlockTabs>
  );
}
