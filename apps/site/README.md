# Lum UI 文档站

基于 Vite、TanStack Router、Fumadocs UI 和 MDX，构建纯静态文件。文档布局、目录、页内导航、代码高亮与复制使用 Fumadocs；没有 Next.js 或站点服务端。

## 开发与构建

在仓库根目录安装依赖后运行：

```sh
bun run dev
bun run --cwd apps/site build
bun run --cwd apps/site typecheck
```

开发入口为 http://127.0.0.1:5179，文档入口为 `/docs`。Dashboard 使用同源 `/examples/dashboard/`，通过 Vite 的第二个 HTML 入口导入 playground，不需要第二个开发服务。

构建产物位于 `apps/site/dist`。可用 Vite preview 直接查看实际产物：

```sh
bun run --cwd apps/site vite preview --host 127.0.0.1 --port 5180
```

静态服务器需要对文档深链接回退到首页，同时保留 Dashboard 的独立 HTML。Nginx 可以使用：

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

服务器的目录索引应使用 index.html，使 `/examples/dashboard/` 命中自己的 HTML。不要把 Dashboard 路径统一改写为站点首页。

## 文档开发

先在 `src/examples` 编写真实 TSX，再使用 `ComponentPreview` 引用。代码模式读取同一个文件原文；参数定义放在 `features/documentation/model/props.ts`，使用 `PropsTable` 展示。中文 MDX 位于 `content/docs`，组件目录通过 meta.json 排序。

`PreviewSurface` 应用外观并为弹层提供同树容器，`AppearanceControls` 共用外观上下文。首页的 `ExampleFrame` 用同源消息更新 iframe 的外观，不重载页面；iframe 的演示数据归 playground 管理。

具名预设只有 Linen。颜色方案、基础圆角和亮暗模式是参数。文档 chrome 与组件预览共享模式，改变外观不会修改默认主题源文件。

代码高亮按需载入，仅给动态 TSX 示例提供对应语法及两套配色；普通 MDX 代码块在构建时高亮。内容按页加载，Dashboard 单独打包，组件包不依赖 Fumadocs 或站点模块。
