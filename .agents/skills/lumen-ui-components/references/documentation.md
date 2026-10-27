# 文档与示例

## 一篇组件文档的固定结构

以 `apps/site/content/docs/components/button.mdx` 为模板，二级标题按顺序各一次：

1. 安装：`ComponentInstallation`，固定提示“首次使用请先完成 [安装配置](/docs/installation)。”，shadcn 本地导入路径。
2. 用法：一个最小可运行 Preview，展开即完整源码。前后不再列 import 清单、重复代码块或默认材质说明。
3. 示例：每个适用能力独立三级标题。只说明代码看不出的行为。
4. 参数：根组件和每个公开子组件各一个点式标题及参数表。

安装提示指项目首次接入，不根据组件是否使用 Provider 决定。Provider 在应用入口配置一次，普通示例不重复包。

```mdx
## 安装

<ComponentInstallation name="example" />

首次使用请先完成 [安装配置](/docs/installation)。

通过 shadcn 安装时，从 `@/components/ui/example` 导入。

## 用法

<ComponentPreview name="example/basic" />

## 示例

### 禁用

<ComponentPreview name="example/disabled" />

## 参数

### Example

<PropsTable name="example" />

### Example.Item

<PropsTable name="example-item" />
```

这里是骨架，不是可直接提交的占位页面。只保留实际存在的公开部件和示例。

## 示例内容

- 精简无关业务，不精简能力覆盖。按实际 API 展示外观、颜色、尺寸、状态、内容组合、受控、表单、定位等；不为了数量加一堆重复示例。
- 展示哪个属性就用相应标签：样式 Glass/Flat，尺寸 Small/Large，状态 Disabled；英文首字母大写。真实操作用操作文案，不把所有按钮写成 variant。
- 纯文字、图标、文字加图标属于内容组合，不藏进 Flat 等样式示例。公共属性覆盖不同形态，例如 Progress 线形与圆形同例展示；专属属性才单独说明。
- 每个示例要能操作并观察结果。不写假分页、空处理器或跳转离开预览的链接；需要链接结构时用不会导航的演示交互。Tooltip 明确说明 Hover/悬停，避免暗示点击。
- 布局使用正常间距，不添加多余业务标题与反馈。预览默认居中；确实需要宽度时由示例根节点限制最大宽度，不在每页补居中样式。
- 材质演示是 MDX 正文的一部分，按这个组件真实适配的材质编写。禁止渲染器自动追加全局材质区；不要求所有组件枚举六种材质。

## 预览、代码和机器可读内容

真实 TSX 放 `apps/site/src/examples/`，较多示例按组件分目录。使用现有发现与源码提取机制，让页面预览、展开代码、Markdown 和 llms 内容同源；不要在 MDX 再维护一份代码。实际查看导出的 Markdown，不能只剩 ComponentPreview 标签。

预览在上、展开代码在下，复用 Fumadocs/Shiki 的高亮与复制；复制和查看 Markdown 也走官方控件。仅命令安装，无 Manual，默认 bun，并提供其他包管理器。安装 URL 使用正式 registry 配置，不从 localhost/origin 推导。

白、黑、彩色背景控制沿用共享 Preview，彩色复用现有背景，不在示例再加亮暗切换。不改变全站主题，不用页面 CSS 修补组件。代码空行遵循 formatter，末尾不人为追加空行。

## 导航与维护

每页有准确 title、中文 description 和合适图标；必要时在 `source.ts` 注册图标。组件按公开英文名 A–Z 排序，Pro 独立分区。无明显关联的组件不合成“xxx 与 xxx”。规划页不生成空组件文档。

API 改动同时改示例和参数数据，逐个确认公开部件的标题、默认值及示例行为。不要只检查四个标题齐全就认为文档合格。
