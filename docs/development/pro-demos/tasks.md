# 双 Demo 与 Pro 交付任务

这是双 Demo 的唯一进度入口。一次只细化正在实施的阶段；每个组件完成源码、安装、文档后，立即实装到页面，再选择下一个组件。长期方案见[总览](README.md)。

## 阶段 0：Playground 基础（已完成）

- [x] 核对现有 Dashboard、外观消息、站点多入口和包构建链。
- [x] 收敛旧设计，删除生产化会话与运行协议，明确展示型 demo 边界。
- [x] 同一 mount/Provider/样式支持 Agent、Dashboard 两个明确入口，旧 Dashboard URL 保持可用。
- [x] 首页能切换两套 iframe 并独立打开；外观更新不重挂载当前 frame。
- [x] 外观合同补 pointer，旧偏好缺字段默认 true；两入口同步 preset/mode/color/radius/pointer。
- [x] 独立与嵌入模式各有唯一外观 owner，共用外观控件。

验收：两套 demo 的独立页面和站内预览均打开；Dashboard 搜索与新建等既有操作保留；修改外观不清空输入或项目状态。Agent 基础页只展示真实组成，不提供假发送或空菜单。

## 阶段 1：AppShell → 立即实装（实现与安装完成）

- [x] AppShell 可调用根与 Navigation/Header/Main/Aside 点式部件；布局不含业务与材质。
- [x] Main 支持 body 与 panels 滚动；导航/检查区状态由调用者控制。
- [x] npm pro 子路径、声明与 registry 真实文件闭包完整。
- [x] 中文 Pro 分区、实际 TSX 预览/源码/Markdown、逐部件参数和路线图同步。
- [x] Dashboard 删除被替代的旧 grid 壳，Agent 同时采用公共 AppShell。
- [x] 相关 typecheck、lint、build；AppShell 的 tgz 与 shadcn 真实消费安装各一次。
- [x] Edge 桌面宽窄检查双入口、外观状态保留、固定头部/main 滚动。
- [ ] AppShell 文档可选区域与 panels 的浏览器交互验收。
- [x] Sol 审查完整 diff、检查敏感数据后本地 commit；不 push。

## 验证记录

2026-11-03：

- 根 `bun run typecheck`、`bun run lint`、`bun run format:check` 与按依赖顺序的 `bun run build` 通过。文档最终修改后站点 typecheck 再次通过。
- `bun test packages/theme/src/appearance.test.ts`：2 pass，覆盖历史偏好补 pointer、显式 false 保留和消息完整校验。
- `bun scripts/pack.ts` 生成本地 tgz。空消费项目安装 scoped tgz，并通过官方 shadcn CLI 安装 `/r/app-shell.json`；文件正确落在 `src/components/ui/pro/app-shell.tsx`。同时导入 npm Pro 子路径与生成源码，TypeScript 和含 Tailwind 插件的 Vite 构建通过。
- 两个应用的双 HTML 入口、`dist/pro/app-shell.js/.d.ts`、registry、Pro Markdown 与 llms 全文均生成；Markdown 含实际 TSX、安装命令和五个部件参数。
- 构建有 Vite/Fumadocs 的模块指令、CSS 与 chunk 大小警告，没有构建失败。浏览器首轮遇到 5179 服务退出，已恢复正常开发服务继续验证，不将连接失败当作组件问题。

- Edge headless 实开首页与两个独立入口；首页由 Agent 切到 Dashboard，独立链接打开正确页面。Dashboard 搜索后切 mode/color/radius/pointer，iframe document、AppShell/main/input DOM 节点与输入“品牌”均保持。独立外观 Popup 调为 dark/24px 时仍是同一个唯一 Provider。
- Dashboard 在 1440×1000、1000×800 下 main 分别滚动 755px、1335px，header/sidebar 几何不变、window.scrollY 为 0。已查看 Agent 亮色与 Dashboard 暗色截图，没有明显布局错位。
- 新建项目已成功显示新行；后续详情的自动断言因项目名同时匹配收藏/更多按钮而中断，未将这项写成已验证。AppShell 文档隐藏 Navigation/Aside 后填满、panels 内外滚动的浏览器验收未完成，保留为定向补验项；不以构建或源码替代。
- 浏览器观察到站点 React script tag 警告和一条 404，未定位具体资源；没有捕获到 pageerror。它们未被当作产品回归结论，也未计入通过项。

截图和几何 JSON 保存在本次临时验证目录，不入库。构建成功不能替代浏览器验证。

## 下一个组件

Sidebar。先检查两套 demo 的真实导航需求，再细化 API 与任务；完成后立即替换页面中的导航组合。之后的 Conversation、Message、PromptInput 逐个推进，不预建一批空部件。

## 后续方向

- 输入与消息：用短小的固定场景展示输入、消息与滚动。
- 工具与结果：按已交付组件加入来源、工具和产物展示。
- Dashboard：出现稳定共同职责时再提炼筛选与表格组合，保留现有业务行为。

后续不提前建立 runtime、持久会话、API client、事件总线、重试 checkpoint 或大型状态 store。
