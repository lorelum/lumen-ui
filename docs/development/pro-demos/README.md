# Pro 组件与双 Demo 设计

本设计建议把 LumenUI 的下一轮建设围绕一个可玩的 Agent 任务工作台展开，再用同一批导航、数据操作和设置能力重构 Dashboard。Agent demo 是主要产品样本；Dashboard 是管理界面的第二种验证环境。两者共同验证 Pro 是否真正可复用，不能把两套页面的业务都搬进组件包。

本轮交付是规划文档。下列目录、API、场景和迁移均为拟议设计；它们不表示相关组件、运行模拟或页面已实现。本设计不接真实模型、后端或外发服务，不发布包、部署或推送。

## 阅读入口

| 文档                                             | 回答的问题                                                           |
| ------------------------------------------------ | -------------------------------------------------------------------- |
| [Agent 产品与逐区交互](agent-product.md)         | 面向谁、完成什么任务、每个区域如何交互、各种状态用户看到什么         |
| [组件与代码架构](components-and-architecture.md) | 哪些抽为 Pro、API 怎样组合、状态归谁、运行怎样取消、目录怎样依赖     |
| [实施顺序与验收](delivery-plan.md)               | 先交哪个可玩版本、Dashboard 如何迁移、包与文档如何交付、怎样确认完成 |

## 关键决定

1. 保留 Bun、Vite、React 和现有主题体系。在同一个 `apps/playground` 中提供 Agent 与 Dashboard 两套 demo，不新增应用包或后端。文档站继续通过同源 iframe 嵌入真实入口。
2. Agent demo 使用 **Lumen Studio** 作为演示标题，场景统一属于虚构团队“Northstar”；它们都是示例文案，不构成新增品牌决策。它是通用任务工作台：研究、代码和文档共享任务与结果的结构，具体内容由预置场景定义。首条可玩路径是依据两份资料生成上线简报；代码场景用于检验文件与 diff，不能反过来把整个产品锁成代码助手。
3. 左侧承担工作区与任务选择，中间承担用户请求、可读的执行过程和结果，右侧承担来源、文件、变更与产物检查。日常阅读以中间为主；检查器按需打开，不能常驻挤占窄屏对话。
4. 演示从空态、资料与模型选择、发送、工具执行、结果检查到续聊形成闭环。补充问题、外发确认、失败与停止是可单独重放的分支，不强制每次出现。普通生成任务不新增确认步骤。
5. `Conversation` 只拥有滚动与锚点，`Message` 只拥有消息展示，`PromptInput` 只拥有输入交互。应用拥有消息、任务、运行、授权结果与产物；Pro 不依赖 Router、模型 SDK 或 demo runtime。
6. Pro 按可玩的阶段抽取，不先建 40 个空组件。首批是应用导航与输入/消息闭环，第二批是工具和结果检查；Dashboard 迁移时再验证 `FilterBar`、`DataTable` 等管理职责是否值得抽取。
7. 文件树与 diff 采用成熟内核，先验证 Pierre；不自研 Tree/Diff，不引入 TanStack Table。面板首版有明确固定宽度与折叠，不为了拖动先增加 Resizable 或持久布局系统。
8. 亮暗两种模式同等设计。界面使用 Linen 中性背景、共享材质和品牌强调；截图提供结构与交互参考，不成为深色限定、逐像素复刻或私有内容来源。

## 已核对的起点

证据范围是本次设计所需源码与契约，不把历史计划当成已经实现的能力。

| 事实                                                                                             | 证据                                                                                                  | 对设计的影响                                                         |
| ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 路线图有 52 个已实现原子组件，Pro 规划为 P0 12、P1 14、P2 14                                     | `apps/site/content/docs/roadmap.mdx`                                                                  | 原子能力已足够组合首条路径；原计划是候选池，不能按数量机械建设       |
| Playground 已按 `model`、`view-models`、`views` 分层                                             | `apps/playground/src/features/dashboard/`                                                             | 重构针对职责与调用宽度，不声称“没有架构”                             |
| `App` 同时接外观、Dashboard 全部状态、sidebar、overlay ref 与固定壳                              | `apps/playground/src/app.tsx:13`                                                                      | 应用入口只保留依赖组装、Provider 与路由，布局和领域移到明确拥有者    |
| `useDashboard` 同时读 hash、持项目与任务、筛选排序、选择、创建、详情和通知                       | `apps/playground/src/features/dashboard/view-models/use-dashboard.ts:18`                              | 拆分领域状态与页内交互；不能把这个大 hook 原样改名为新架构           |
| `ProjectTable` 已用 Table、Tabs、Select、Dropdown、Checkbox，`ActivityChart` 已用 Chart/Recharts | `views/projects/ProjectTable.tsx`、`views/overview/ActivityChart.tsx`                                 | 不是重做表格/图表内核；迁移选择语义、筛选、排序和组合职责            |
| fixed viewport、折叠 sidebar、固定 navbar、只有 main 滚动已明确实现                              | `app.tsx:21`、`views/DashboardExample.tsx:32`                                                         | 保留有效布局契约，分离责任不能造成整页滚动退化                       |
| iframe 已核对 origin/source/type，并在 ready 后同步外观                                          | `apps/site/src/features/showcase/ExampleFrame.tsx`、`apps/playground/src/app/model/use-appearance.ts` | 复用消息边界与无刷新更新，不另造广播系统                             |
| UI build 只扫描 `src/components` 直系 TSX，exports 只有 `components/*`                           | `packages/ui/vite.config.ts:8`、`packages/ui/package.json:26`                                         | `pro/*` 需要显式构建、声明和 registry 支持，不能假定新增文件自动交付 |

## 参考与取舍依据

参考只服务本次设计，不能替代 LumenUI 自己的契约。

- AI Elements 的 Conversation、Tool、Confirmation 展示了可组合的消息、工具与确认边界；本设计吸收展示职责，保留 LumenUI 的点式 API、材质与中立数据合同，不安装或复制整套库。参考：<https://elements.ai-sdk.dev/components/conversation>、<https://elements.ai-sdk.dev/components/tool>、<https://elements.ai-sdk.dev/components/confirmation>。
- assistant-ui 的 ExternalStoreRuntime 展示了外部状态接入与 UI 分离的路径；本设计只保留 runtime 与显示状态的边界，不为 demo 引入完整聊天框架。参考：<https://www.assistant-ui.com/docs/runtimes/custom/external-store>。
- Pierre Trees 的扁平路径、搜索、键盘、虚拟化能力与 Diffs 的文件/差异预览适合检查器；样式适配留在本地边界，不能把外部 API 缩成只有 `items/onClick` 的假通用组件。参考：<https://pierre.com/trees>、<https://github.com/pierrecomputer/pierre/tree/main/packages/trees>、<https://diffs.com/docs>。
- TanStack Router 支持独立 React 及 hash history；选择它是因为两 demo 需要真实地址、任务深链、过滤 search params 和前进后退，且站点已经采用。它只进入 playground，不进入 UI 包；不用 TanStack Start、Query 或 Table。参考：<https://tanstack.com/router/latest/docs/guide/history-types>、<https://github.com/TanStack/router>。

依赖的版本与分发检验放在[实施验证记录](delivery-plan.md#依赖调研快照)，实施时以真实消费项目验证后的版本为准。

## 本阶段保留与延后

现在确定产品路径、状态归属、组件边界、安装链路和迁移顺序。局部样式值在实现时随真实布局校准，但不能悄悄改变滚动、取消、状态一致性或组件业务边界。

真实模型接入、登录、多用户协作、远程持久化、真实外发、后台定时任务、代码执行、语音、在线代码编辑、消息分支编辑、通用运行调试台和可拖动面板均不属于两个 demo 的首版。出现实际使用需求后分别设计；没有可用行为的入口不在 UI 中占位。
