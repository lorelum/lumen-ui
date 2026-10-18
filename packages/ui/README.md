# Lum UI

基于 shadcn/ui、Base UI 与 Tailwind v4 的 React 组件库。提供操作、表单、表格、卡片、弹层与图表组件；组件不包含业务请求、路由和权限逻辑。

## 安装与样式

下面以本地生成的非 scoped 包为例：

```sh
bun add ./lum-ui-0.0.1-alpha.0.tgz react@19 react-dom@19
bun add -d tailwindcss@4 @tailwindcss/vite@4
```

在 Vite plugins 中启用 `@tailwindcss/vite`，在应用 CSS 引入：

```css
@import "tailwindcss";
@import "lum-ui/theme.css";
@source "../node_modules/lum-ui/dist";
```

```tsx
import { Button } from "lum-ui/components/button";
import { Card, CardHeader, CardTitle, CardContent } from "lum-ui/components/card";
import { themePresets, type ThemePreset } from "lum-ui/themes";

<section className="lorelum-ui bg-background text-foreground" data-preset="linen">
  <Card>
    <CardHeader>
      <CardTitle>项目</CardTitle>
    </CardHeader>
    <CardContent>
      <Button onClick={onCreate}>新建项目</Button>
    </CardContent>
  </Card>
</section>;
```

组件可按路径导入，也可从包根导入。`themes` 提供预设元数据与默认值。`theme.css` 已包含 Linen 和动画规则，不需要安装 `@lorelum/theme`。

使用 scoped 包时，安装名、导入路径与 `@source` 路径统一换成 `@lorelum/lum-ui`。两个包从同一源码生成，React / React DOM 是外部 peer dependency。

## 预设与弹层

只提供 `Linen`（`linen`）一个预设；根元素增加 `dark` 类切换暗色。省略 `data-preset` 使用 Linen。外观偏好、跟随系统与持久化由应用管理。

Dialog、Select 与 DropdownMenu 的内容默认 portal 到 body。如果主题根是页面内的局部元素，向内容组件传入该根内的容器，确保弹层继承同一预设与模式：

```tsx
<SelectContent portalContainer={overlayContainer}>
  <SelectGroup>
    <SelectItem value="active">进行中</SelectItem>
  </SelectGroup>
</SelectContent>
```

`overlayContainer` 应是主题根内已挂载的 DOM 元素。example 的根页面演示了容器的创建和传递方式。标准 Base UI 的 `render`、受控状态与原生语义继续可用，不额外引入业务包装。

Card 提供 `default`（白色边界与轻阴影）、`soft`（浅灰绿底）、`plain`（无外框）三种呈现，用来表达内容层次。Button、Input、Select 与 Badge 使用胶囊形，Dialog 使用更宽松的间距与柔和阴影。优先使用这些 variant，不在消费页覆写组件外观。

主题字体栈优先 Inter Variable / Inter，中文使用系统字体。字体文件由消费应用选择提供；example 通过 `@fontsource-variable/inter/wght.css` 自托管。

## 维护

公开源码按组件组织在 `src/components/`；theme 是颜色、圆角与阴影的唯一来源。新增组件通过官方 shadcn CLI，不另写重复基础控件。example 展示真实交互，但其中的演示数据与项目模型不属于组件 API。

上游源码许可见 `THIRD_PARTY_NOTICES.md`。Lum UI 自有代码标记 UNLICENSED，公开使用许可另行确定。
