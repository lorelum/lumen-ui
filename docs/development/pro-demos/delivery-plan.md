# 双 Demo 交付方式

工作进度与验证证据只维护在 [tasks.md](tasks.md)。本文件规定循环方式与边界，不细化远期组件排期。

## 连续交付范围

先让 Playground 有明确的 Agent 与 Dashboard 入口，共用挂载、Provider、样式和外观接入。首页通过同源 iframe 切换预览，独立链接指向实际 HTML。Dashboard 的旧入口、三个 hash 页面和项目操作保留。

AppShell 在两套 demo 使用。Dashboard 删除被替代的 grid 与滚动职责；Agent 从空壳开始，只显示已完成的公共组件和原子组合。两套应用不复制 Provider，不互相读取领域状态，也不在 Agent 内部提供 Dashboard 导航。

持续按单组件循环交付，实际顺序按依赖而非页面从上到下排列。先完成 ToolCall、Reasoning 和 Message，再完成 Conversation 的完整组合；ModelSelector 合同先于 PromptInput 组合；Plan、确认和追问进入有序消息流。具体重设计及依赖见[重设计方案](redesign/README.md)。只为有独立交互价值的能力创建公共组件，普通文件复用 Attachment。

## 每个组件的循环

1. 从页面里一个具体用途写出最小 JSX，确定值、动作、表面和滚动由谁拥有。
2. 组合已有原子，落实精炼的公开 API；没有业务需求不增加状态或扩展点。
3. 接通 npm 子路径、声明与 shadcn 文件闭包。
4. 提供中文文档、真实 TSX 示例与逐部件参数；预览和 Markdown 同源。
5. 立即在 Agent 中使用，删除被替代的私有职责，完成本轮获准的检查。浏览器、截图和点击验收仅在用户明确要求时进行。
6. 审查完整 diff、更新 tasks 与路线图，按授权 commit/push，核对远端 SHA 后继续下一组件。

文档按“安装、用法、示例、参数”组织，主例无需重复 Provider。已交付组件才进入侧栏与路线图完成清单。组件与页面的界限由实际职责决定，不把每个区域都包装成 Pro。

## Dashboard 逐块迁移

AppShell 接入只改应用壳与 main 滚动，保留 `useDashboard` 的数据行为、筛选、详情、新建与通知。Agent 的 Sidebar 交付不重构 Dashboard。只有独立任务明确要求 Dashboard 区域迁移时，才调整对应组合。

概览、项目、成员仍围绕团队项目协作；真实数据与操作已有含义，就不为了原子覆盖率加入无关控件。Table、Chart 等保留成熟内核，筛选与选择不成为新的数据引擎。

## 验收按边界选择

- 行为：两个独立入口、站内切换、外观更新不丢 Dashboard 输入，既有项目核心路径可用。
- 布局：桌面宽窄窗口里头部固定、main 或明确子面板滚动；不安排手机测试。
- 结构：App 仅组装，feature 拥有自身状态；AppShell 无业务，旧 grid 职责被删除；没有空层或展示所不需的运行系统。
- 安装：首个 Pro 实际安装 tgz 子路径和 shadcn JSON，检查声明、文件、import 与必要依赖。仅检查 JSON 存在不算完成。
- 文档：真实预览可用，导出的 Markdown/llms 含完整代码、安装命令和参数。
- 静态：执行受影响 workspace typecheck、lint 与一次按 theme → ui → playground → site 顺序的 build。通过后没有新变化就不重复全库检查。

新遇到的普通环境问题在授权范围内修复。截图与日志放临时目录，证据摘要写 tasks，不提交运行产物。每阶段完整 diff 和敏感信息检查后本地 commit；push、发布和部署按各自授权执行。
