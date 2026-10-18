# Lum UI 开发规则

- 仓库保持 private。发布 npm、公开仓库、推送和部署需要任务明确授权；打包不等于发布。
- ui 维护 shadcn 组件及必要工具；theme 维护主题值和 Tailwind 映射；playground 只组合真实组件。组件外观通过语义变量和 variant 表达，不在 example 用 className 或选择器覆写组件颜色、字体和圆角。
- 使用 Bun、严格 TypeScript、OXC。组件按需通过官方 @shadcn CLI 引入；添加前查 docs、info 和 dry-run，更新前看 diff，不批量安装、不覆盖定制源码。
- 本库使用 Base UI 路线，保留标准组合与 API。优先语义变量、variant 和组合，不给业务另造表单框架或权限包装。
- theme 是主题唯一源，显式 .lorelum-ui 作用域，dark 类切换暗色；主题偏好与业务状态由消费应用拥有。
- 允许 apps/site 使用 Vite、TanStack Router、Fumadocs 构建文档站。组件包不引入文档站、认证、RBAC 或业务 Router，不发业务请求。
- React 保持外部 peer dependency，包产物不内置 React。源码 alias 不泄漏到 JS 和声明文件。
- scoped 与 unscoped 包来自同一源码；改包名只发生在临时打包目录，不维护第二份组件。
- 改组件后做相关类型与实际预览检查；改打包配置后安装真实 tgz 验证。不要为样式加大量单测或只断言源码文字的测试。
- 文档写中文。打包产物、node_modules、环境文件、凭据和截图不提交；提交前检查实际 diff。
- 只维护一个具名预设 Linen（linen）；预设与亮暗模式独立，不保留旧主题或兼容分支。主题值写入 theme/src/presets/linen.css，公共语义映射写入 foundation.css，名称登记在 index.ts。组件中不判断预设名。
- example 按 model、view-models、views 分目录；本地演示状态不进入组件包。新增操作必须能实际改变演示状态，不放无效按钮或假分页。
- 局部主题内的 Dialog、Select、DropdownMenu 应传 portalContainer，保证弹层继承同一预设。组件保留官方 Base UI 组合方式。

- 色彩以黑白为底，Lorelum 品牌绿为 #35b88f。Linen 的分区采用低饱和灰绿；品牌绿用于进度、图表、链接、选中与焦点。默认主按钮保持墨色，不把所有文本、按钮或背景统一染绿。警告与错误保留各自语义色。

- 文档站使用中文 MDX，先复用 ComponentPreview、PropsTable、PreviewSurface 和 ExampleFrame。代码预览读取同一个真实示例源文件。iframe 同源嵌入 playground，不复制 Dashboard。主题仅 Linen，颜色方案和圆角是参数。
