# 文档与示例

## 先规划内容再写示例

新增组件先读三处明确的参照，不需要全仓搜索：

- `apps/site/content/docs/components/button.mdx`：按样式、颜色、尺寸、图标和状态分类，例子不掺无关业务。
- `apps/site/content/docs/components/dropdown.mdx`：说明容易误用的行为，例如 closeOnClick、受控状态和定位；精简不等于只剩 Preview。
- `apps/site/src/examples/card/materials.tsx`：材质经过用途筛选，没有把强调操作的 Tinted/Danger 填进内容卡片。

先列覆盖表，再写 TSX 和正文。表放工作记录即可，不展示给文档读者。每项代表一个读者需求，不要求每个 prop 都单独开示例。

| 读者要做什么（以 Textarea 为例） | 参数或组合                                              | 例子放哪里                 | 必须讲清什么                                                |
| -------------------------------- | ------------------------------------------------------- | -------------------------- | ----------------------------------------------------------- |
| 输入带提示的文本                 | placeholder、Field.Label                                | 最小用法                   | 空值提示不代替标签；参数表列 placeholder                    |
| 设置初始内容或控制值             | defaultValue、value、onValueChange/onChange             | 受控示例                   | 初始值与受控值不同；回调参数不同，不要求同时使用两种回调    |
| 控制输入区高度                   | rows、autoSize、style.maxHeight                         | 自动高度                   | 最小行数、上限、超出滚动和关闭自适应后的行为                |
| 校验内容长度                     | Field.validate、validationMode；原生 maxLength 是硬限制 | 长度校验或表单             | 超长保留内容并报错，删回范围后恢复；不要误用 maxLength 截断 |
| 显示不可编辑内容                 | disabled、readOnly                                      | 各自例子或一个明确状态对比 | 不能编辑的原因及是否参与提交不同，参数不能合成一个布尔值    |
| 接入表单                         | name、required、Field.Error、Form                       | 表单                       | 字段关联、内联错误和保存回调                                |
| 定制外观                         | variant、material、focusEffect                          | 样式、适合的材质、焦点     | 哪个表面被替换，不能拿无意义的染色证明 API 存在             |

覆盖等级：最小用法已清楚展示的 placeholder 不必重复开章节；会改变交互的自适应、受控和校验要有真实示例；不常用 DOM 属性可归入继承说明。**placeholder、rows、value、defaultValue、disabled、readOnly、name、required、maxLength、常用值变化回调等不得藏在“其他原生属性”里。**先按组件用途选常用项，不对所有组件强行添加同一清单。

参数覆盖与示例价值分开判断：常用原生属性在参数表说明，只有能展示可见差异或需要实际操作才能理解的能力才安排示例。输入类型可选数字约束、密码显隐等代表行为，在一个紧凑示例中呈现；邮箱校验可放进表单，不为每个 type 单列输入框或章节。同一份受控值能自然展示计数、校验和清空时合并呈现。不要把原生 number 宣称为带格式化、精确小数计算的专用 NumberInput。

长度场景先分清软校验与硬限制。Input/Textarea 的超长反馈示例使用 Field.validate 和适当的 validationMode，允许继续输入并显示错误，内容删回范围后恢复；原生 maxLength 会阻止输入，保留原生含义并说明区别，不为此在组件里维护第二套错误状态或悄悄重定义属性。

参数表来自需求与真实签名的交集，不是只收集新写的类型字段。独立属性分别成行：value 与 defaultValue、disabled 与 readOnly 不是一个参数。默认值没有声明就写“—”或明确浏览器行为，不编造默认值。

规划完成后反查一次：有没有文档宣称支持却没有说明用法的能力？有没有例子使用的关键参数没进参数表？有没有仅为数量添加、没有独立学习价值的示例？在实现前解决这些缺口，而不是最后随机补案例。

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

工具展示预设在独立“工具预设”专区说明接入、各预设的真实示例与参数；ToolCall 文档保留通用行为和专区链接。独立 npm 扩展在接入页集中说明依赖安装与 Tailwind 扫描，各预设页链接该配置，不生成不存在的 shadcn 安装命令。

## 示例内容

- 精简无关业务，不精简能力覆盖。按实际 API 展示外观、颜色、尺寸、状态、内容组合、受控、表单、定位等；不为了数量加一堆重复示例。
- 展示哪个属性就用相应标签：样式 Glass/Flat，尺寸 Small/Large，状态 Disabled；英文首字母大写。真实操作用操作文案，不把所有按钮写成 variant。
- 纯文字、图标、文字加图标属于内容组合，不藏进 Flat 等样式示例。公共属性覆盖不同形态，例如 Progress 线形与圆形同例展示；专属属性才单独说明。
- 每个示例要能操作并观察结果。不写假分页、空处理器或跳转离开预览的链接；需要链接结构时用不会导航的演示交互。Tooltip 明确说明 Hover/悬停，避免暗示点击。
- 布局使用正常间距，不添加多余业务标题与反馈。示例整体居中，文字保持左对齐；过程、消息和长文本示例根节点用 `w-full min-w-0 max-w-xl`，Conversation 可用 max-w-2xl，宽度不足时随预览收缩。预览层约束直接子节点，不因 data-slot 排除组件；长代码由自身滚动处理，不给整个预览添加 overflow-hidden 或用深层选择器改组件布局。
- 材质演示是 MDX 正文的一部分，只展示经用途筛选且文字、占位、错误、焦点可读的材质。遵循 [材质选例](materials.md#先筛选适合的材质再展示)，不把“类型接受”当作“视觉适合”。禁止自动追加全局材质区，也不能手工挑一堆不合用途的预设凑数。

## 预览、代码和机器可读内容

真实 TSX 放 `apps/site/src/examples/`，较多示例按组件分目录。使用现有发现与源码提取机制，让页面预览、展开代码、Markdown 和 llms 内容同源；不要在 MDX 再维护一份代码。实际查看导出的 Markdown，不能只剩 ComponentPreview 标签。

预览在上、展开代码在下，复用 Fumadocs/Shiki 的高亮与复制；复制和查看 Markdown 也走官方控件。仅命令安装，无 Manual，默认 bun，并提供其他包管理器。安装 URL 使用正式 registry 配置，不从 localhost/origin 推导。

白、黑、彩色背景控制沿用共享 Preview，彩色复用现有背景，不在示例再加亮暗切换。不改变全站主题，不用页面 CSS 修补组件。代码空行遵循 formatter，末尾不人为追加空行。

## 导航与维护

每页有准确 title、中文 description 和合适图标；必要时在 `source.ts` 注册图标。组件按公开英文名 A–Z 排序，Pro 独立分区。无明显关联的组件不合成“xxx 与 xxx”。规划页不生成空组件文档。

API 改动同时改示例和参数数据，逐个确认公开部件的标题、默认值及示例行为。不要只检查四个标题齐全就认为文档合格。

## 从一个能力写到可运行文档

以给组件增加“受控值”为例，落地顺序如下：

1. 在 `apps/site/src/examples/example/controlled.tsx` 默认导出完整 React 组件，文件内包含所有 import、演示数据和必要状态。不要依赖另一个示例的私有函数，否则展开源码无法直接用。
2. 让控件的值与 onValueChange 等真实回调连接，并提供可观察的变化。不能只把页面下方的文字改了，而组件仍用 defaultValue。
3. MDX 的 `### 受控` 中使用 `<ComponentPreview name="example/controlled" />`，名称是 examples 下去掉 `.tsx` 的路径。无需手动注册 Preview。
4. 在 `componentProps` 中补相应部件的参数类型、默认值与行为，MDX 用匹配键的 PropsTable。
5. 构建后读取这一页 `.md`：应该能看到完整 TSX，不是只有标签。查看真实预览，操作控件确认回调能改变值。

参数数据的形状位于 `apps/site/src/features/documentation/model/props.ts`：

```ts
"example-content": [
  {
    name: "material",
    type: "MaterialInput",
    defaultValue: "Panel（中性表面）",
    description: "替换内容表面的材质；实例 tint 优先于 color。",
  },
],
```

这只是字段格式。defaultValue 必须根据组件代码填写，不能把上面的 Panel 默认值机械复制给别的组件。继承大量原生属性时列出重要能力和额外规则，不重新抄整本 DOM 手册；公开自定义属性不能漏掉。

## 如何取舍示例

| 能力       | 好的示例                                         | 无效或误导的示例                          |
| ---------- | ------------------------------------------------ | ----------------------------------------- |
| 外观       | 同一条件并排展示公开 variant                     | 每个 variant 换背景、尺寸和颜色，无法比较 |
| 颜色       | 默认、语义色、自定义变量；保持同种 variant       | 把颜色全放进 Flat 章节或只修改 label      |
| 位置       | 几个方向直接可见，或真正绑定 side/align 的选择器 | 选择器只更新文字，弹层永远向左下          |
| 禁用/只读  | 真实属性阻止对应操作，并保持可读                 | 只降低 opacity，事件仍触发                |
| 表单       | 提交后内联错误，改正后可提交                     | 每个事件弹 alert，或用浏览器错误气泡      |
| 长内容     | 内容确实超过允许高度，滚动目标明确               | 只有两行内容却命名“长内容滚动”            |
| 自定义渲染 | 使用真实可操作元素，本地状态发生变化             | 点击跳走或只 console.log 掩盖交互缺失     |
| 复杂组合   | 基础能力已各自展示后，增加一个有用途的组合       | 只有一个大业务页面，读者找不到属性怎么用  |

优先简单但完整的示例。不是每个属性都单独开章节：属于同一用途的可放一起比较；没有明显关联的内容不能为了省事合并“xxx 与 xxx”。不要擅自新增用户没要求的演示业务或营销文案。

## 页面、导航与图标的具体登记

页面写在 `apps/site/content/docs/components/example.mdx`，frontmatter 使用真实公开名、中文描述和图标键：

```yaml
title: Example 示例
description: 简要说明组件用途。
icon: PanelsTopLeft
```

在 `apps/site/content/docs/components/meta.json` 的 `pages` 数组插入 `example`，按组件英文名排序。它是文档文件名，不是完整 URL。不要改坏同文件的 title/icon。

`apps/site/src/lib/source.ts` 的 `documentIcons` 将图标键映射到 lucide-react 组件。键已存在就直接使用；没有时同时增加对应 import 和映射项。只写 frontmatter 字符串而不登记会导致图标缺失。

根导航由 `apps/site/content/docs/meta.json` 的 pages 管理。新增基础组件不需要每次改根导航；新增真实 Pro 分区时再登记 `pro`，在 `content/docs/pro/meta.json` 管理该区的 A–Z 页面，不创建空占位页。
