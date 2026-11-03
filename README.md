# LumenUI

基于 shadcn/ui 的 React 组件库。组件包为 `@lorelum/lumen-ui`，主题源为 `@lorelum/lumen-ui-theme`，`apps/playground` 用真实组件组成 Agent 工作台与 Dashboard，`apps/site` 提供 Vite + Fumadocs 文档站与同源 iframe 演示。

## 开发

```sh
bun install --frozen-lockfile
bun run dev          # 文档站 http://127.0.0.1:5179
bun run dev:example  # Playground，根入口兼容 Dashboard
```

两个开发服务均提供 `/examples/agent/` 与 `/examples/dashboard/`。两套 demo 共用挂载、Provider、样式与外观控件，直接使用 AppShell 的固定视口布局。Dashboard 桌面侧栏可收起，页头固定，只有 main 内容滚动；窄屏使用顶部导航。

首页可切换两套 iframe 并独立打开。外观支持亮暗、颜色、圆角和动作手形；修改外观保留页面输入，切换 demo 重新载入对应示例。独立页面通过顶栏“外观”使用同一组控件。文档提供预览、真实源码与参数；唯一具名预设为 Linen。

Agent 页面以静态欢迎与 Northstar 简报内容展示组件组合；Dashboard 保留概览、项目、成员、搜索筛选、收藏、多选完成、新建详情与待办。演示内容不连接模型或业务服务；项目修改只在页面会话内保留，外观偏好保存在本机。

Pro 按“研发一个组件、立即实装一个区域”的循环推进。进行中的阶段、交付范围与验证证据见 [双 Demo 任务](docs/development/pro-demos/tasks.md)，设计边界见[总览](docs/development/pro-demos/README.md)。

```sh
bun run typecheck
bun run lint
bun run format:check
bun run build
bun run pack
```

`pack` 只生成两个本地 tgz：`@lorelum/lumen-ui` 和 `lumen-ui`，来自同一源码。它不发布 npm，也不公开仓库。

## 目录与职责

```text
packages/
  theme/src/
    foundation.css       # 语义变量与 Tailwind 映射
    presets/linen.css    # Linen 的亮暗值
    index.ts             # 预设名称与默认值
    theme.css            # CSS 入口
  ui/src/components/     # shadcn 组件、变体与公开 API
  ui/src/pro/            # 可独立安装的组合组件
apps/site/
  content/docs/          # 中文 MDX 与组件参考
  src/features/          # 文档预览、参数表、外观控制与 iframe
  src/examples/          # 真实组件示例，代码模式读取同一文件
apps/playground/src/
  app/model/             # 外观偏好
  app/views/             # 示例工具栏
  entries/               # Agent 与 Dashboard 的显式入口
  features/agent/        # 展示 fixtures 与页面组合
  features/dashboard/
    model/               # 项目类型与演示数据
    view-models/         # 筛选、选择、新建等页面状态
    views/               # 布局、概览、项目与成员页面
scripts/                 # 复制主题产物、生成本地安装包
```

## 第一批组件

优先调整页面重复使用、能决定整体观感的组件；业务布局留在 example，不进入库。

| 用途       | 组件                                 | 调整重点                         |
| ---------- | ------------------------------------ | -------------------------------- |
| 操作和输入 | Button、Input、Select、Checkbox      | 高度、圆角、焦点、禁用与选择状态 |
| 内容和数据 | Card、Table、Badge、Avatar、Progress | 阅读层次、密度、边界和状态表达   |
| 导航和弹层 | Tabs、Dropdown、Dialog               | 选中状态、层级、间距与键盘操作   |
| 表单和反馈 | Field、Label、Empty、Separator       | 标签、错误提示、空结果与分隔     |
| 图表       | Chart                                | 图表配色、网格、提示与图例       |

Linen（`linen`）是唯一预设，以黑白和中性灰为底，使用蓝色强调主操作、选中和焦点，控件使用 Lumen 材质。亮暗模式属于同一预设；暗色是配套设计。组件使用语义变量，不包含主题名分支。参考提炼与主题使用见 [主题说明](packages/theme/README.md)。

Dashboard 的统计使用一条中性灰面板，表格以行分隔，图表和待办分别使用边界卡片与柔和底色。示例字体使用自托管 Inter Variable，中文回退到系统字体；组件库不强制下载字体。

组件通过官方 `@shadcn` CLI 获取，采用 `base-nova` / Base UI。添加前在 `packages/ui` 运行 `info`、`docs` 和 `add --dry-run`，更新前查看 diff。CLI 指向的 `theme.css` 是导入入口，主题值按职责整理进 `foundation.css` 或具体预设。跨仓使用见 [组件使用说明](packages/ui/README.md)。

根包和 playground 禁止发布。发布需要明确授权。产物、node_modules、环境文件和运行截图不纳入版本控制。自有代码标记 UNLICENSED，第三方源码遵循其原许可。

文档站的开发与静态部署见 [站点说明](apps/site/README.md)，模块与预览通信设计见 [文档站规划](docs/planning/文档站.md)。
