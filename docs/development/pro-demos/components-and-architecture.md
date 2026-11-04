# 组件与代码架构

公共 Pro 负责可复用 UI，Playground 负责展示内容与局部交互。一个组件的研发、文档和页面实装构成一次循环；没有实际职责，不创建目录、Context、store 或协议。

## 已有链路与调整

原 `app.tsx` 同时组合 Provider、Dashboard 状态、侧栏、旧 grid 和 overlay；`main.tsx` 直接挂载 Dashboard。站点 `example.tsx` 引入同一入口，`ExampleFrame` 在 ready 握手后同步外观。Dashboard 的 `useDashboard` 拥有项目、筛选、表单和 hash 页面选择。

调整后，两个轻量入口分别调用 `mountDemo("agent" | "dashboard")`。mount 只创建 React root、导入公共字体和样式；`App` 组装唯一外观 Provider 与对应 feature。Dashboard 状态和哈希仍归 Dashboard feature；Agent 的静态内容属于自己的 model，出现交互才新增局部 view-model hook。

不新增 Router：两个 demo 已由 HTML 路径区分，Dashboard 的三个 hash 页面没有逼出新的路由需求。任务深链或多页面导航真正出现时再评估，组件包不依赖 Router。

## AppShell 公开组合

```tsx
import { AppShell } from "@lorelum/lumen-ui/pro/app-shell";

<AppShell>
  <AppShell.Navigation>{navigation}</AppShell.Navigation>
  <AppShell.Header>{header}</AppShell.Header>
  <AppShell.Main scroll="body">{content}</AppShell.Main>
  {inspectorOpen && <AppShell.Aside>{inspector}</AppShell.Aside>}
</AppShell>;
```

上例省略由调用者提供的 ReactNode 与开关状态。根组件固定视口；网格为 `auto minmax(0, 1fr) auto` 三列及 `auto minmax(0, 1fr)` 两行。Navigation 跨两行，Header 横跨主区和 Aside，Main 与 Aside 位于第二行；缺少导航或 Aside 时对应 auto 轨道自然收起。

| 部件       | 责任                                               | 不负责                            |
| ---------- | -------------------------------------------------- | --------------------------------- |
| AppShell   | 固定高度、裁切与区域排布                           | 业务、路由、材质、折叠状态        |
| Navigation | 导航结构槽，宽度由调用者设置                       | 菜单、Drawer、活动项              |
| Header     | 固定头部                                           | 解析标题与操作、自动搬动 children |
| Main       | body 默认原生 main 滚动；panels 只管理 flex 与裁切 | 消息跟随底部、子面板内容          |
| Aside      | 右侧结构槽                                         | 检查对象、开关与窄屏 Drawer       |

部件继承对应 DOM 属性、ref、className 与 style。布局不添加 material、pointer 事件或业务 Context。Navigation 用 div 结构槽，可容纳现有 aside；Header/Main/Aside 分别保留 header/main/aside 语义。body 与 panels 是两种明确滚动方式，不按 demo 名称添加分支。

Dashboard 直接用 AppShell.Navigation/Header/Main 替代旧 grid；其侧栏宽度与折叠由 DashboardDemo 唯一持有，项目业务 hook 保留。Agent 也直接使用相同公共子路径，不复制一套壳。

## 外观与入口责任

| 模块                                    | 拥有的规则或状态                            |
| --------------------------------------- | ------------------------------------------- |
| `src/main.tsx`、`entries/`              | 显式 demo 参数、挂载、样式；无 feature 状态 |
| `src/app.tsx`                           | Provider 和 demo feature 组装               |
| `app/model/use-appearance.ts`           | 独立偏好或嵌入消息的唯一设置                |
| `app/views/AppearanceFields.tsx`        | 共享可控外观表单，不保存第二份设置          |
| `app/views/DemoAppearance.tsx`          | 独立入口的外观 Popup；嵌入时隐藏            |
| `features/dashboard/`                   | 现有项目数据与交互、哈希、侧栏、overlay     |
| `features/agent/model/`                 | 短小展示 fixtures；没有状态时不建 store     |
| `features/agent/views/`                 | 已交付组件的页面组合                        |
| 站点 `ExampleShowcase` / `ExampleFrame` | demo 选择、iframe 与父页外观同步            |

站内嵌入时父页是外观 owner。`ExampleFrame` 核对同源、当前 iframe 的 source 与 ready type；子页核对同源、parent source 和完整 AppearanceSettings 后直接更新 Provider 输入，不改变 key。只有切换 demo 才重建 iframe。独立入口读取偏好并提供同一组控件；不会同时接受父页控制。

AppearanceSettings 包含 preset、mode、color、radius、pointer；pointer 默认 true。历史偏好只缺 pointer 时补默认，其他非法值回默认。消息仍要求完整设置，避免把未验证的部分输入当成有效合同。主题 Provider 与局部预览显式传 pointer，动作光标仍由共享规则决定。

## 界面状态按用途归位

常量内容放 model；纯派生函数也放对应领域。包含交互规则的 hook 放 view-models；views 负责组件装配。一个普通开关可以就近 useState，不为符合 MVVM 新建转发 hook。多个区域协调同一状态时，提升到最近共享拥有者，不用 effect 复制。

Agent 消息使用有序内容片段表达正文、公开思考摘要、连续工具段和需要处理的动作。阶段和调用使用稳定标识，不把工具固定排在正文前，也不跨正文合并工具。公共展示合同与 Demo fixture 按[重设计方案](redesign/README.md)确定；不建立模型连接、checkpoint、API client 或持久 session。

维护演练：新增一个外观字段时修改主题合同、唯一控件与两端 Provider 接线，feature 不变；调整 Agent 展示文本只改实际消费它的 fixture，AppShell 不变；加入 Sidebar 时只在 Agent 接入任务导航，Dashboard 的导航与业务保留。

## 安装边界

Pro 源码为 `packages/ui/src/pro/<name>.tsx`；只在真实独立职责出现时拆同名目录。包构建显式扫描 Pro 直系入口，exports 为 `./pro/*`，声明保持相对引用。根入口只导出点式根与公开类型，不留平铺兼容值。

registry 单独登记已交付 Pro，目标在 `@ui/pro/`，只包含实际文件与依赖；引用原子时继承必要闭包并核对重写路径。文档 Pro 独立 A–Z 分区，实际 TSX 同时作为预览、源码与 Markdown，不为规划条目创建空页面。
