# LumenUI 文档站

基于 Vite、TanStack Router、Fumadocs UI 和 MDX，构建纯静态文件。文档布局、目录、页内导航、代码高亮与复制使用 Fumadocs；没有 Next.js 或站点服务端。

## 开发与构建

在仓库根目录安装依赖后运行：

```sh
bun run dev
bun run --cwd apps/site build
bun run --cwd apps/site typecheck
```

开发入口为 http://127.0.0.1:5179，文档入口为 `/docs`。Agent 与 Dashboard 分别使用同源 `/examples/agent/`、`/examples/dashboard/`，各自 HTML 入口调用 Playground 的同一个 mount，不需要第二个开发服务。

构建产物位于 `apps/site/dist`（生产域名：`https://ui.lorelum.com`，构建时同时生成 `robots.txt`、`sitemap.xml`、`llms.txt` 与 `en/llms.txt`）。可用 Vite preview 直接查看实际产物：

```sh
bun run --cwd apps/site vite preview --host 127.0.0.1 --port 5180
```

## 部署到 Cloudflare Workers

线上站点部署在 **Cloudflare Workers Static Assets**（项目名 `lumen-ui`，自定义域 `https://ui.lorelum.com`），配置见 [wrangler.jsonc](wrangler.jsonc)。`assets.not_found_handling: "single-page-application"` 会先命中真实静态文件与目录索引（保留 `/examples/agent/`、`/examples/dashboard/`、`/llms.txt`、`/en/llms.txt`、`/docs/**/*.md`、`/robots.txt`、`/sitemap.xml`），其余前端路由回退到 `/index.html`。

- **正式发布（推荐）**：在 GitHub Actions 手动运行 `Deploy site`（`.github/workflows/deploy-site.yml`），并在仓库 `production` Environment 配置 `CLOUDFLARE_API_TOKEN` 与 `CLOUDFLARE_ACCOUNT_ID`。
- **本地直传**：完成 `wrangler login` 后在根目录运行 `bun run deploy:site`。

若改用自建 Nginx，同样需要对文档深链接回退到首页，并保留两个 demo 的独立 HTML：

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

服务器的目录索引应使用 index.html，使 `/examples/agent/`、`/examples/dashboard/` 命中自己的 HTML。不要把 demo 路径统一改写为站点首页。

部署时保留 `licenses/bundled.md` 和 `licenses/inter.txt`：前者记录随站点打包的 JavaScript 依赖许可，后者是自托管 Inter 字体的完整 OFL 许可。

## 文档开发

先在 `src/examples` 编写真实 TSX，再使用 `ComponentPreview` 引用。预览下方的 Expand code 展开同一个文件原文；参数定义放在 `features/documentation/model/props.ts`，使用 `PropsTable` 展示。中文 MDX 位于 `content/docs`，组件目录通过 meta.json 排序。

`PreviewSurface` 应用外观并为弹层提供同树容器，`AppearanceControls` 共用外观上下文与 Playground 的外观字段。首页的 `TemplateShowcase` 通过懒加载直接内嵌渲染 Playground 的 `DashboardDemo` / `AgentDemo`，与站点共享同一外观上下文且不阻塞首屏包体积，同时保留独立示例页用于新窗口打开。

具名预设只有 Linen。颜色方案、基础圆角和亮暗模式是参数。文档 chrome 与组件预览共享模式，改变外观不会修改默认主题源文件。

代码高亮按需载入，仅给动态 TSX 示例提供对应语法及两套配色；普通 MDX 代码块在构建时高亮。内容按页加载，Dashboard 单独打包，组件包不依赖 Fumadocs 或站点模块。

## Lumen 材质调参

`/lumen` 是独立的左右布局实验页：左侧在背景上展示操作控件、确认面板和语音通知三个可交互案例，右侧调整染色、透光度、背景模糊、边缘高光、边缘柔化、阴影深度和圆角。背景提供色彩、网格与纯色，便于判断材质对不同背景的反应。重置恢复所选材质的默认参数，复制 CSS 导出与材质配方配套的变量。

实验参数与状态分别放在 `features/lumen/model` 和 `view-models`，页面与控件放在 `views`；材质 CSS 由 `packages/theme/src/materials/lumen.css` 拥有，通过共享主题入口载入。实验不改变全站 Linen 预设。材质不使用实体描边；`::before` 使用上下定向偏移的内阴影形成反光弧面，弧面在迎光处较宽、沿圆角向侧面收窄，不使用等宽环形蒙版；更宽的内阴影提供柔光。边缘柔化同时控制细反光的清晰度与内侧过渡；阴影扩散与透明度联动，只对材质背后使用背景模糊，不运行噪点、色散或内容折射。

参考 SVG 的浅色填充与外阴影用于判断材质层次，不把导出图中的混合模式和滤镜节点逐项做成用户参数，也不将参考资产纳入组件包。参数与 React 接口由 theme 统一提供，调参页只保存局部状态。

默认色彩背景使用自制 SVG 色场和 vgpu / WebGPU：SVG 只栅格化并上传一次，WGSL 通过低频位移改变纹理采样，形成缓慢流动的曲面。渲染限制为 30 帧、DPR 1.25 和最多 150 万像素；隐藏页面暂停，离开页面或切换到其他背景时释放资源。系统要求减少动态效果、WebGPU 不可用或初始化失败时显示静态 SVG。背景模块位于 `features/lumen/background`，GPU 运行时代码按需载入，组件包不依赖 vgpu。

### 材质预设与动画控制

Lumen 调参页有六套场景材质，分别用于控件、面板和通知，不增加新的全站主题：

| 材质     | 用途               | 填充与效果                             |
| -------- | ------------------ | -------------------------------------- |
| 通透控件 | 悬浮工具与轻量操作 | 高透光、较少模糊、清楚的迎光边缘       |
| 标准控件 | 日常按钮与切换控件 | 平衡透光、模糊与表面高光               |
| 强调按钮 | 主要操作           | 不透明品牌蓝、浅色文字与克制的边缘高光 |
| 危险操作 | 删除等危险操作     | 不透明红色填充，与强调按钮共用结构     |
| 浮层面板 | 弹窗与信息浮层     | 较厚的浅色填充、更多背景模糊与更深阴影 |
| 烟色通知 | 语音状态与悬浮通知 | 深色半透明填充、浅色文字与柔和边缘     |

点击左侧案例或通过「调整对象」选择要编辑的组件；每个案例独立保留参数与基准预设。重置和复制 CSS 只作用于当前案例。操作控件支持创建与收藏，确认面板支持发布与返回编辑，语音通知支持暂停与继续。

预设定义在 `packages/theme/src/materials/presets.ts`。这些数值是根据参考材质建立的调参起点，不宣称是 Apple 官方实现或完整参数。选中预设后仍可调整七项参数，界面标记「已微调」；重置回到所选预设。文字明暗根据染色和透光度计算，不增加独立的文字颜色参数。复制 CSS 导出实际参数及计算后的文字颜色。

背景动画与材质状态独立。色彩背景支持播放／暂停、0.25–2 倍速度、0–200% 幅度；暂停保留当前画面，幅度为零时停止无变化的连续绘制。控制变化更新同一 renderer，不重新创建 GPU 设备。切换为网格或纯色时不挂载 GPU 背景。

调参页的按钮直接使用正式 Button 的 material 属性，面板与通知通过 useMaterial 接入。应用主题根使用 LumenProvider；预设、参数解析与材质 CSS 都由 theme 拥有，实验页只维护选中对象、局部参数与交互。React 用法与可操作示例见文档站「主题与外观」。
