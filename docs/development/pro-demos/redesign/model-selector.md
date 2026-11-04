# ModelSelector：能识别调用路线的模型选择

ModelSelector 面向 Agent 的模型目录选择。用户要看清选中了哪个模型、通过哪个提供方调用，能按名称、模型标识或提供方找到目标，也能理解为什么某项不可用。默认列表应直接呈现这些信息，不要求每个消费方先用 Badge、span 和重复过滤函数拼一个模型菜单。根省略 children 时直接提供完整搜索选择体验；Content 省略 children 时提供完整内容，点式部件用于必要定制。

本设计定义组件、文档与局部演示；不查询供应商，不验证模型能力，不管理 provider 账户，不执行模型调用。推理档位与权限是工具栏中独立的配置入口，模型列表不内置 Low/Medium/High，也不把权限包装成模型属性。

## 已确认的基础与缺口

`packages/ui/src/pro/model-selector.tsx` 只有 Combobox 的别名、固定 Glass 触发器、搜索框与宽度，默认选项没有模型信息结构。`apps/site/src/examples/pro/model-selector/groups.tsx` 由应用拼名称、说明和能力 Badge，过滤逻辑也由例子自己写。`AgentComposer.tsx` 再写一份相似结构；它的模型数据没有提供方或调用标识。

现有 `components/combobox.tsx` 已提供 Base UI 的筛选、列表、分组、选中勾、键盘导航、空态与 Status，浮层统一走 `shared/floating-content.tsx`。已安装 `@base-ui/react@1.9.0` 支持对象值、`itemToStringLabel`、`itemToStringValue`、`isItemEqualToValue`、受控搜索、`filter` 和分组 items。无需第二套弹层或选择状态。

用户参考中的有效层级是：触发器展示已选模型；列表每行主要是名称、次要的调用标识、可识别图标和选中勾。提供方或目录来源可以作为分组标题。模型能力标签不是默认列表的主内容，推理和权限则在触发器外各占一个入口。

## 用户路径与可观察规则

1. 触发器显示选中模型的图标与名称，没有选择时显示“选择模型”。图标默认装饰性，不重复播报；无图标时使用一个统一中性的模型图标，不伪造品牌 logo。
2. 点击或键盘打开，搜索输入获得焦点。输入模型名称、实际 modelId、选择 id、提供方名称或关键词都能匹配；搜索只筛选调用方给出的目录，不发送网络请求。
3. 默认列表是一列紧凑选项。主要行显示模型名称；次要行显示提供方与 modelId（缺省时显示 id）。同名不同路线仍可区分。选中勾在行末固定位置，文字截断不能挤掉它；完整标识保留在可访问说明中。
4. `groupByProvider` 启用时按 provider.id 分组，分组顺序和组内顺序均沿用原输入首次出现顺序。组标签显示 provider.name；组内仍保留 modelId。搜索提供方可以找到该组全部匹配模型，空组不留下标题。
5. 不可用项保持可见，展示具体原因，不能通过点击或 Enter 选择。不可用原因是普通次要文字，不能只藏在无法聚焦的禁用项 Tooltip 中；不把整个长列表降低透明度。
6. 选择后关闭弹层，焦点返回触发器；再次打开按 Base UI 保留当前选择与定位。组件不自动切换推理、权限或运行中任务。Escape 关闭不改变已选值。

名称不是身份。`id` 是列表内唯一、稳定的选择路线标识；同一个厂商模型经不同服务、账户或路由提供时，使用不同 id。`modelId` 是供用户辨认的实际调用标识，不要求全局唯一。组件不解析 id 的斜线或冒号来猜提供方。

选定模型后来被标为不可用时，触发器仍显示这项并给出不可用状态；不能静默改选其他模型。选项刷新后已选 id 不在目录时，保留已选对象展示“目录中不可用”，应用决定重新选择或暂时禁发。加载中的临时空目录不宣称模型已被删除。模型目录和应用当前选择都由调用方拥有，组件不为这些情况创造持久化状态。

## 数据与公开 API

使用最小的模型展示结构，泛型保留应用额外字段。比继续接受任意值多了明确合同，但换来默认搜索、身份比较和行结构的一致性；不强迫应用把 provider API 的完整响应交给 UI。

```tsx
export interface ModelSelectorProvider {
  id: string;
  name: string;
  icon?: React.ReactNode;
}

export interface ModelSelectorModel {
  id: string;
  name: string;
  modelId?: string;
  provider: ModelSelectorProvider;
  icon?: React.ReactNode;
  description?: string;
  keywords?: readonly string[];
  disabledReason?: string;
}

export type ModelSelectorProps<Model extends ModelSelectorModel> = Omit<
  Primitive.Root.Props<Model, false>,
  | "items"
  | "filteredItems"
  | "multiple"
  | "itemToStringLabel"
  | "itemToStringValue"
  | "isItemEqualToValue"
> & {
  items: readonly Model[];
  groupByProvider?: boolean; // 默认 false；平铺保持最紧凑的默认菜单
  loading?: boolean; // 默认 false；调用方正在获取或刷新目录
};
```

Root 继续继承 `value/defaultValue`、`onValueChange`、`open/defaultOpen/onOpenChange`、`inputValue/onInputValueChange`、`disabled`、`readOnly`、`name`、`required`、`filter` 与 Base UI 的事件 details；单选泛型不能用 any 抹掉。未传 filter 时默认按 name、id、modelId、provider.id/name、keywords 做大小写无关的包含匹配，按空白拆分的多个词必须全部命中合并后的搜索文本；description 也参与搜索。显式 filter 由调用方拥有全部匹配语义，`filter=null` 交给已有外部数据路径，不再做内置过滤。

内部固定 `itemToStringLabel=model.name`、`itemToStringValue=model.id`、`isItemEqualToValue=(a,b)=>a.id===b.id`；这些是专用组件的身份合同，不重新开放互相矛盾的映射开关。目录刷新产生新对象时，相同 id 仍是同一个选择。重复 id 是调用方数据错误，演示 fixtures 与类型/行为检查确保唯一，不新增请求级校验框架。

`disabledReason` 非空表示不可用并提供说明；`undefined` 表示可选。不要另添一个与原因互相矛盾的 `available` 布尔值。业务元数据可扩展 ModelSelectorModel，例如能力记录或成本信息，但组件不解释这些字段，也不会默认绘制成标签。

| 部件                          | 默认职责与扩展                                                                                                                                                                               |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ModelSelector.Trigger         | Primitive.Trigger 组合 Button，默认 `variant="clear" color="default" size="sm"`；无 children 时显示默认 Value 与 chevron；开放 Button 的 variant/color/size/material 及 Primitive render/ref |
| ModelSelector.Value           | 从 Primitive.Value 读取实际选中对象，默认显示模型图标和名称；placeholder 可替换，children 可自定义可见摘要                                                                                   |
| ModelSelector.Content         | 组合 Combobox.Content，默认约 24rem，受视口剩余空间约束；side/align/material/portalContainer 等沿用既有能力                                                                                  |
| ModelSelector.Search          | 带搜索图标的真实 Combobox.Input；placeholder 默认“搜索模型或提供方…”，保留输入原生属性与 ref                                                                                                 |
| ModelSelector.List            | 无 children 时根据过滤后的集合渲染默认 Item；children 函数接收模型以自定义 Item 内容，groupByProvider 仍由 Root 的同一配置控制                                                               |
| ModelSelector.Item            | `model` 为具体模型；组合 Combobox.Item，固定 value=model 和 disabledReason 所表达的禁用；无 children 时渲染图标、名称、标识、可选说明/不可用原因，沿用既有选中勾                             |
| ModelSelector.Empty           | 保持 Primitive.Empty 的匹配语义；loading 时不显示“没有模型”，默认显示可清空搜索词的提示                                                                                                      |
| ModelSelector.Status          | 复用 Combobox.Status；用于加载、刷新失败或目录说明，默认不自行请求或重试                                                                                                                     |
| ModelSelector.Header / Footer | 可选的无额外材质布局，用于实际目录来源说明、管理入口或重试按钮，不默认放一个没有业务动作的齿轮                                                                                               |

保留 Group/GroupLabel/Collection 作为低层布局部件只会让同一集合同时存在 Root 自动分组与调用方分组两条路径，因此迁移到统一的 `groupByProvider`。List 的行 render function 和 Item.children 保留需要的内容自由度；若消费方需要任意领域分组、任意值模型或多选，直接使用 Combobox，不继续扩大这个模型选择组件。

Item 的 children 只替换内容，不覆盖根级不可用规则与选中标记。默认 icon 优先取 model.icon，再取 provider.icon，最后取中性图标；不导入品牌图标服务或请求远程资源。description 仅在提供时增加一行，默认无能力 Badge 墙。

### 最小 JSX

```tsx
import { useState } from "react";
import { ModelSelector, type ModelSelectorModel } from "@lorelum/lumen-ui/pro/model-selector";

const models = [
  {
    id: "workspace/standard",
    name: "Lumen Standard",
    modelId: "lumen-standard",
    provider: { id: "workspace", name: "工作区服务" },
  },
  {
    id: "workspace/reason",
    name: "Lumen Reason",
    modelId: "lumen-reason",
    provider: { id: "workspace", name: "工作区服务" },
  },
] satisfies ModelSelectorModel[];

export default function ModelSelection() {
  const [model, setModel] = useState<(typeof models)[number] | null>(models[0]);
  return (
    <ModelSelector items={models} value={model} onValueChange={setModel}>
      <ModelSelector.Trigger />
      <ModelSelector.Content>
        <ModelSelector.Search />
        <ModelSelector.Empty />
        <ModelSelector.List />
      </ModelSelector.Content>
    </ModelSelector>
  );
}
```

示例使用显式命名的本地 fixtures，不拿未知版本的真实厂商模型伪造能力承诺。真实接入由应用把目录映射为上述展示结构。最小例不在菜单外重复“已选：…”；触发器和列表勾选已经给出真实反馈。

### 与 PromptInput 的边界

AgentComposer 以一份受控 model 值连接 ModelSelector，再根据该模型的应用能力数据渲染旁边的 reasoning Select。模型变更时应用同步处理推理档位合法性；有能力但无默认值时，不能凭空选 Medium 或 Auto。权限 Dropdown 使用另一份应用配置，模型选择不提升权限。

模型选择器允许在 Agent 运行中修改“下一次发送”的选择。PromptInput 的应用提交处理把模型、推理和权限一起捕获为快照；ModelSelector 不读取 PromptInput context，也不订阅生成状态。

## 加载、失败与无障碍

`loading` 只影响选择器的显示和目录失效判断，不强制禁用仍在目录内的可选项。首次无数据加载时，Status 显示加载文字/Spinner，Empty 暂不出现；刷新期间有旧数据时仍可使用已知可用项，应用若不能接受旧数据可明确 disabled。失败时调用方停止 loading，并在 Status 或 Footer 显示原因和真正可操作的重试，组件不展示一个不会执行的默认按钮。

打开、关闭、方向键、Enter、Escape、焦点返回以及被禁用项的导航遵循 Base UI。搜索与列表不能改成几套手写 click 监听器。保留最近主题 portal 与 fixed 定位，长列表由原 Combobox.List 滚动，不套额外 ScrollArea 破坏活跃项滚入视口。

触发器具备“选择模型”的可访问名称与当前值，搜索框有独立 label。默认模型行的名称为主要 label，provider/modelId/description/disabledReason 通过说明语义连接，视觉截断不截掉可访问文本。不可用状态用文字与 disabled 共同表达，已选状态由 ItemIndicator 与 Primitive aria-selected 共同表达，不只换颜色。

## 外观与实现位置

触发器默认 Clear，在 PromptInput 中形成轻量文本入口；独立表单或工具区可显式用 Glass/Flat/Solid。Button 的完整 variant、颜色与 material 语义沿用原组件，示例不靠 className 覆盖圆角、颜色或阴影。

弹层只绘制一层共享 Panel 表面。搜索区、组标题、模型行、Footer 不再铺卡片；名称和标识的层级使用正文/次要文字语义色。列表行保留既有 hover/highlight、键盘焦点和已选勾，禁用原因仍可读。图标和勾占固定槽，长名称/标识仅在文本区收缩。窄屏按可用宽度收缩，不出现宽菜单溢出视口。

| 位置                                            | 责任                                                                                       |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `packages/ui/src/pro/model-selector.tsx`        | 公开根、点式导出与类型；保留既有子路径                                                     |
| `packages/ui/src/pro/model-selector/model.ts`   | 模型展示类型、搜索文本匹配和 provider 分组纯函数；不依赖 UI 或网络                         |
| `packages/ui/src/pro/model-selector/context.ts` | 目录、groupByProvider、loading 及可用性派生；不镜像选中/搜索/open 状态                     |
| `packages/ui/src/pro/model-selector/parts.tsx`  | Trigger/Value/Search/List/Item/Content/Empty/Status/Header/Footer；复用 Combobox 与 Button |

实现不要求每个部件一个文件；上述边界对应数据派生、跨部件配置和真实 UI 三种职责。选中状态始终在 Primitive 中，受控值由应用持有，Value 通过 Primitive.Value 获取，不能自己再存一份 selectedModel。

新增底层依赖为零，继续使用现有 `@base-ui/react@1.9.0`、Button、Combobox、lucide-react 与 cn。可选 Spinner 通过现有组件提供。Registry 需在 `scripts/registry/items/pro.ts` 纳入新辅助文件和嵌套 import 重写；UI 子路径与 Vite Pro 入口已存在，只检查生成输出，不再造第二套导出机制。

## 迁移与取舍

字符串列表和任意对象模型迁为 ModelSelectorModel；主示例不再要求手写 itemToStringLabel/filter。AgentComposer 的 DemoModel 增加稳定 provider 与 modelId，删除能力 Badge 堆叠，三种配置的关系在应用层表达。旧 Group/GroupLabel/Collection 示例迁为 groupByProvider，旧 Item.value 迁为 Item.model；不保留重复别名。

继续把所有结构交给 children 的方案成本最低，但只是再做一层 Combobox 别名，默认使用者仍需重复理解模型身份、过滤与不可用信息。把所有模型参数和 provider 连接管理塞进菜单则让模型选择变成业务设置页面。本方案仅固定模型目录选择所需的信息结构和默认行为，其他配置继续独立组合。

## 文档覆盖与验收

页面仍为安装、用法、示例、参数。最小用法是默认 Trigger、Search、List；同一用途的能力可以合并，不机械按每个字段生成一个例子。

| 学习用途          | 预览必须展示                                                                                 |
| ----------------- | -------------------------------------------------------------------------------------------- |
| 基本选择          | 默认行结构、触发器当前值、已选勾和真实切换                                                   |
| 提供方与搜索      | 同名不同 provider 的模型、可选分组、按名称/id/provider 搜索与无结果；搜索后无空组            |
| 不可用与目录状态  | 原因可读、不可选、已选失效不静默替换、首次 loading 和失败重试；局部 state 模拟即可           |
| 受控/非受控及表单 | value/defaultValue、name 提交稳定 id、disabled/readOnly 的真实区别；不重复最低例中的静态反馈 |
| 定制内容和触发器  | 行内额外说明或实际状态、Clear/Glass 触发器、图标、render/ref 与适用的 Panel 材质覆盖         |
| Agent 组合        | 在 PromptInput 的配置示例演示模型、推理、权限三入口；本页链接过去，不复制一套业务示例        |

逐部件参数表需覆盖 Root 的 items/value/defaultValue/onValueChange、groupByProvider/loading/filter、open/inputValue、disabled/readOnly/name/required；模型数据字段；Trigger 的外观/render/ref；List 的默认与自定义 children；Item 的 model/children；Content 定位、材质和 portal；Search 常用输入属性；Empty/Status 与 Header/Footer 的内容职责。

后续实施验收包括：对象重建后按 id 保留选择；同名路线可区分；默认搜索命中提供方和标识；分组搜索没有空标题；禁用项不能提交且说明可读；加载不闪无结果；失效选择不自动换模型；键盘和焦点保持 Base UI 行为；长名称和长列表不挤掉勾或溢出视口。结构检查确认没有第二份 selected/open/query state、模型参数枚举或业务请求。执行 UI/site 类型、lint、构建、registry 消费闭包与导出 Markdown 检查；浏览器、截图与点击验收按该轮用户授权，不把静态检查当作视觉结论。
