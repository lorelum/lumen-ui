# @lorelum/lumen-ui-theme

LumenUI 的主题源，提供语义变量、Tailwind v4 映射及唯一预设 **Linen**（`linen`）。常规应用通过 `@lorelum/lumen-ui/theme.css` 加载样式，从 `@lorelum/lumen-ui/themes` 或包根导入 `LumenProvider`、`useLumenTheme`、`useMaterial` 与 `defineTheme`，无需单独安装此主题包。主题包自身也提供 `@lorelum/lumen-ui-theme/react` 入口；同一个应用应统一使用 UI 包导出的 React 绑定，避免混用两套 context。

## 色彩与组件

默认品牌色为天青蓝（亮色 `#2296f8` 配白字，暗色 `#52b2ff` 配深墨字 `#091524`）。设置 `--brand` 可改变品牌色阶、Primary 和焦点提示。背景、正文、边框使用独立中性灰阶。普通组件共用 `--surface` / `--surface-foreground`，默认填充按用途读取 `--surface-control`、`--card`、`--popover`：亮色以白色为基础，暗色控件使用较浅灰、面板和弹层使用深灰。显式传入 `material` 时采用该材质的完整配色。危险、成功和警告保持独立语义色。

Button 的外观与颜色分开：`variant` 为 `solid`、`glass`、`clear`、`flat`，`color` 支持 `default`、`primary`、`danger` 和自定义 CSS 颜色。组件展示文字与示例属性对应，英文首字母大写，例如样式用 Solid、颜色用 Primary、尺寸用 Small、材质用 Clear。

## 使用

```css
@import "tailwindcss";
@import "@lorelum/lumen-ui/theme.css";
```

```tsx
import { defineTheme, LumenProvider } from "@lorelum/lumen-ui/themes";

const theme = defineTheme({
  materials: {
    player: {
      extends: "smoked",
      blur: 12,
      light: { tint: "#303632" },
      dark: { tint: "#141e19" },
    },
  },
  variables: {
    default: { "--brand": "#2296f8" },
  },
});

<LumenProvider mode="dark" theme={theme}>
  <Application />
</LumenProvider>;
```

`LumenProvider` 创建 `.lumen-ui` 主题根和弹层容器，并接受标准 `div` props。亮暗模式不是两个预设；应用维护当前模式并通过 `mode` 传入，provider 不读写 `localStorage`。嵌套 provider 继承外层主题与模式，可用自己的 `theme` 或 `mode` 覆盖局部值。未设置 `data-preset` 时使用 Linen，组件不判断预设名。

`LumenProvider` 的 `theme` 和 `mode` props 均可选，分别使用 `ThemeDefinition` 与 `"light" | "dark"`。在自定义组件中，`useLumenTheme()` 返回最近 provider 的有效主题和模式。

`src/theme.css` 汇总主题 CSS，`src/foundation.css` 维护语义映射，`src/presets/linen.css` 维护 Linen 的亮暗值。颜色、基础圆角以及面板、弹层和控件阴影都从这里提供；UI 包通过 `@lorelum/lumen-ui/theme.css` 暴露该样式，不要求应用直接安装主题包。

字体栈优先 Inter Variable / Inter，并为中文保留系统字体。主题不附带字体下载；example 使用 `@fontsource-variable/inter` 自托管，字体采用 OFL-1.1 许可。

## 外观参数

`appearanceStyle(settings)` 将 preset、mode、color 和 radius 转成作用域根上的 CSS 变量。`defaultAppearance` 是默认参数；`colorSchemes` 提供天青蓝（`blue`）与曜石黑（`obsidian`）两套颜色方案，`radiusOptions` 提供 8、16、24 三档。默认天青蓝直接继承 Linen CSS；曜石黑在亮色下使用深炭黑配浅字、在暗色下自动反转为霜白配深字。

这些是 Linen 内的参数，不是新的预设。默认 16px 保留胶囊控件，其他档位通过 `--control-radius` 调整控件圆角，同时调整面板基础半径。模式由应用传入 `LumenProvider`；偏好持久化与 iframe 通信仍由应用负责。

## 材质

材质预设为 `clear`、`balanced`、`tinted`、`danger`、`panel` 和 `smoked`。它们定义表面参数，不会增加主题预设。通过 `defineTheme` 可按名称扩展材质，并为亮暗模式分别覆盖参数：

```ts
const theme = defineTheme({
  materials: {
    player: {
      extends: "smoked",
      blur: 12,
      light: { tint: "#303632" },
      dark: { tint: "#141e19" },
    },
  },
});
```

`MaterialParameters` 包含接受任意 CSS 颜色（含变量）的 `tint`、0–100 范围的 `transmission`、`highlight` 与 `shadow`，以及以 px 为单位的 `blur` 和 `edgeSoftness`；可选的 `foreground` 接受任意 CSS 颜色。圆角由具体组件控制。

在自定义组件中，`useMaterial(input)` 返回 `className`、`style` 与 `data-material`，应展开到该组件自己的 DOM 元素，并将返回的 class 与 style 和组件已有值合并。自定义名称可用模块扩展登记：

```ts
declare module "@lorelum/lumen-ui/themes" {
  interface MaterialRegistry {
    player: true;
  }
}
```

UI 组件通过 `material` 使用同一组预设。组合型组件将材质传给实际表面：`DialogContent`、`Dropdown.Content`、`Select.Trigger` / `Select.Content`、`TabsList`、`ChartContainer`；`Progress` 的 material 作用于内部轨道。Label、Field、Separator、Table 等结构或内容组件仅在显式传入时应用材质，避免层层重复铺玻璃。弹层继续通过最近 Provider 的容器继承主题。

跟随光按组件用途选择：Button、Input、Select 触发器保留，Dropdown 的 Button 触发器沿用相同反馈；Card、Dialog、Dropdown 与 Select 弹层、TabsList 容器关闭跟随光。自定义展示容器使用 `useMaterial(material, { interactive: false })`；它不关闭静态边缘、阴影或内部控件的交互。

## 边缘反光

外沿使用细轮廓与左右偏移的反射，表面采用上灰下亮的轻渐变。`::before` 绘制内侧白色反光，`edgeSoftness` 控制其柔化，`highlight` 控制反射强度，`shadow` 控制轻投影。材质使用 `border: 0`，自定义组件应保留 `::before`，文字与图标不参与边缘效果。

Button 与 Input 的 Glass、Flat 共用 `controlMaterial(surface, color?, theme?, mode?)` 配方。省略 color 时使用 default 公共表面色；指定 primary、danger 时传入所在 Provider 的 theme 和 mode，以读取主题材质扩展。它只生成材质参数；Input 通过外层表面显示共享边缘，内层保留原生输入与表单行为。Button 与 Input 的 Flat 不显示外部阴影，其他表面的控件阴影由 `--shadow-sm` 配置，亮暗参数一致，仅颜色不同。

## 公共聚焦反馈

`MaterialFocus` 从 React 入口导出，放入有定位和圆角的真实材质表面，用 `active` 控制。聚焦时直接增强材质已有的轮廓与反光，并显示淡色表面与柔光；`glow={false}` 仅关闭外侧柔光。主题使用 `--focus-color`、`--focus-surface-light`、`--focus-shadow`、`--focus-duration` 统一控制颜色、表面提亮、外侧柔光及显隐过渡，阴影中的 `currentColor` 跟随控件的反馈颜色。编辑期间保持静止。
