# LumenUI

[English](README.md) · [简体中文](README.zh-CN.md)

![LumenUI 工作台组件展示](apps/site/public/images/og-preview.png)

基于 **Base UI**、**shadcn/ui** 和 **Tailwind CSS v4** 的开源 React 组件库。提供 **52 个基础组件**、**13 个 AI 工作台 Pro 组件**与 **Linen** 光学玻璃材质体系；既支持通过 shadcn CLI 按需拷贝源码，也可以直接安装 npm 组件包。

## 核心能力

- **Linen 光学玻璃材质**：内置 `clear`、`balanced`、`panel`、`smoked`、`tinted`、`danger` 预设，通过 `useMaterial()` 与 `LumenProvider` 统一控制透射、模糊、边缘高光、指针跟随柔光和亮暗主题。
- **52 个基础组件**：基于 Base UI 无障碍原语和 Tailwind CSS v4，统一采用点式子部件 API（如 `Card.Header`、`Dialog.Content`、`Tabs.List`）与完整 TypeScript 类型。
- **13 个 AI 工作台 Pro 组件**：覆盖 `AppShell`、`Conversation`、`Message`、`PromptInput`、`ModelSelector`、`Reasoning`、`ToolCall`、`ToolConfirmation`、`Plan`、`Question`、`Sources`、`Sidebar`、`PageHeader`，不绑定特定模型 SDK 或后端协议。
- **可选 Tool Presets（`@lorelum/lumen-ui-tool-presets`）**：把宿主工具调用映射为文件读取、代码差异（基于 `@pierre/diffs`）、命令输出与自定义结果视图。
- **双通道接入**：同一套组件同时支持 `shadcn` 源码安装（`@lumen-ui/*`）和 `@lorelum/lumen-ui` npm 包安装。

## 快速开始

### 方式一：通过 shadcn CLI 安装源码

在 React 19 + Tailwind CSS v4 项目中初始化 shadcn（选择 Base UI），在 `components.json` 中加入 registry：

```json
{
  "registries": {
    "@lumen-ui": "https://cdn.jsdelivr.net/npm/@lorelum/lumen-ui@latest/registry/{name}.json"
  }
}
```

按需添加组件：

```sh
npx shadcn@latest add @lumen-ui/button
```

### 方式二：安装 npm 组件包

```sh
npm install @lorelum/lumen-ui
npm install -D tailwindcss @tailwindcss/vite
```

在全局 CSS 引入主题并扫描包产物：

```css
@import "tailwindcss";
@import "@lorelum/lumen-ui/theme.css";
@source "../node_modules/@lorelum/lumen-ui/dist";
```

在应用根节点包裹一次 `LumenProvider`：

```tsx
import { Button, LumenProvider } from "@lorelum/lumen-ui";

export function App() {
  return (
    <LumenProvider mode="light">
      <Button>继续</Button>
    </LumenProvider>
  );
}
```

完整的 bun / pnpm / yarn 命令、Vite 配置、主题定制和本地试用方法见 [安装文档](apps/site/content/docs/installation.mdx)。

## 仓库目录

| 目录                    | 职责                                                                             |
| ----------------------- | -------------------------------------------------------------------------------- |
| `packages/ui`           | 52 个基础组件、13 个 Pro 组件、主题绑定与 shadcn registry（`@lorelum/lumen-ui`） |
| `packages/theme`        | Linen 主题、Tailwind 语义变量与光学玻璃材质实现                                  |
| `packages/tool-presets` | 可选的 `ToolCall` 展示预设（`@lorelum/lumen-ui-tool-presets`）                   |
| `apps/site`             | 中英双语文档站、交互预览、材质调参页与 shadcn registry                           |
| `apps/playground`       | Agent 工作台与 Dashboard 完整交互示例                                            |
| `scripts`               | 构建脚本、registry 生成器与本地打包                                              |

## 本地运行与校验

需要 Node.js 22.12+，以及 [package.json](package.json) 指定的 Bun 版本：

```sh
bun install --frozen-lockfile
bun run dev
```

访问 `http://127.0.0.1:5179/` 打开中文文档站（英文版在 `/en`），示例分别位于 `/examples/agent/` 和 `/examples/dashboard/`。所有示例均使用本地数据，无需 API Key。

```sh
bun run format:check
bun run lint
bun run typecheck
bun run test
bun run pack
```

## 参与贡献

- [贡献指南](CONTRIBUTING.md)
- [反馈问题](https://github.com/lorelum/lumen-ui/issues/new/choose)
- [安全报告](SECURITY.md) · [社区行为准则](CODE_OF_CONDUCT.md)
- [发布手册](docs/development/开源发布.md) · [文档站部署](apps/site/README.md)

## 许可

本项目采用 [MIT 许可证](LICENSE) 开源。第三方代码与上游许可声明见 [UI 第三方声明](packages/ui/THIRD_PARTY_NOTICES.md) 与 [Tool Presets 第三方声明](packages/tool-presets/THIRD_PARTY_NOTICES.md)。
