# Lum UI

基于 shadcn/ui 的 React 组件库。组件包为 `@lorelum/lum-ui`，主题源为 `@lorelum/theme`，`apps/playground` 用真实组件组成 Dashboard，`apps/site` 提供 Vite + Fumadocs 文档站与 iframe 演示。

## 开发

```sh
bun install --frozen-lockfile
bun run dev          # 文档站 http://127.0.0.1:5179
bun run dev:example  # 独立 Dashboard
```

Dashboard 使用固定视口高度的左右布局：桌面侧栏可收起为图标栏，顶部导航独立固定，只有右侧 main 内容滚动。窄屏使用固定的顶部导航。

首页在 iframe 中展示 Dashboard，下方提供亮暗、颜色方案与圆角调整；文档页提供预览/代码切换、用法和参数表。页面使用唯一预设 Linen；顶栏切换亮暗模式，也可以重置演示数据。侧栏可进入概览、项目和团队成员。项目支持搜索、筛选、排序、收藏、多选完成、新建与详情；待办可以勾选。项目修改只保留在页面会话中，外观偏好保存在本机。图表使用固定的 10 月样本，不连接业务服务。

```sh
bun run typecheck
bun run lint
bun run format:check
bun run build
bun run pack
```

`pack` 只生成两个本地 tgz：`@lorelum/lum-ui` 和 `lum-ui`，来自同一源码。它不发布 npm，也不公开仓库。

## 目录与职责

```text
packages/
  theme/src/
    foundation.css       # 语义变量与 Tailwind 映射
    presets/linen.css    # Linen 的亮暗值
    index.ts             # 预设名称与默认值
    theme.css            # CSS 入口
  ui/src/components/     # shadcn 组件、变体与公开 API
apps/site/
  content/docs/          # 中文 MDX 与组件参考
  src/features/          # 文档预览、参数表、外观控制与 iframe
  src/examples/          # 真实组件示例，代码模式读取同一文件
apps/playground/src/
  app/model/             # 外观偏好
  app/views/             # 示例工具栏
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
| 导航和弹层 | Tabs、DropdownMenu、Dialog           | 选中状态、层级、间距与键盘操作   |
| 表单和反馈 | Field、Label、Empty、Separator       | 标签、错误提示、空结果与分隔     |
| 图表       | Chart                                | 图表配色、网格、提示与图例       |

Linen（`linen`）是唯一预设，参考 Beside 首页的白色画布、墨色胶囊按钮与轻盈排版，结合 Lorelum 品牌绿，将分区调整为接近中性的灰绿底色。亮暗模式属于同一预设；暗色是配套设计。组件使用语义变量，不包含主题名分支。参考提炼与主题使用见 [主题说明](packages/theme/README.md)。

Dashboard 的统计使用一条灰绿面板，表格以行分隔，图表和待办分别使用边界卡片与柔和底色。示例字体使用自托管 Inter Variable，中文回退到系统字体；组件库不强制下载字体。

组件通过官方 `@shadcn` CLI 获取，采用 `base-nova` / Base UI。添加前在 `packages/ui` 运行 `info`、`docs` 和 `add --dry-run`，更新前查看 diff。CLI 指向的 `theme.css` 是导入入口，主题值按职责整理进 `foundation.css` 或具体预设。跨仓使用见 [组件使用说明](packages/ui/README.md)。

根包和 playground 禁止发布。发布需要明确授权。产物、node_modules、环境文件和运行截图不纳入版本控制。自有代码标记 UNLICENSED，第三方源码遵循其原许可。

文档站的开发与静态部署见 [站点说明](apps/site/README.md)，模块与预览通信设计见 [文档站规划](docs/planning/文档站.md)。
