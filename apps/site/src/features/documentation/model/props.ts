export interface PropDefinition {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}
export const componentProps = {
  button: [
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "按 variant + color 使用对应预设",
      description:
        "覆盖 variant 与 color 组合对应的默认材质。可传入预设名，或 { preset, ...参数 } 局部调整；显式设置时完整覆盖默认材质。",
    },
    {
      name: "variant",
      type: '"solid" | "glass" | "clear" | "flat"',
      defaultValue: '"solid"',
      description:
        "solid 使用实填充；glass/clear 保留玻璃透明度并按 color 染色；flat 使用淡填充，且无边缘反光和模糊，无外部阴影。",
    },
    {
      name: "color",
      type: '"default" | "primary" | "danger" | CSSProperties["color"]',
      defaultValue: '"primary"',
      description:
        "支持 default、primary、danger 语义色或任意 CSS 颜色，包括 hex、oklch()、var()。同时控制表面与文字染色；显式 material 优先。",
    },
    {
      name: "size",
      type: '"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"',
      defaultValue: '"default"',
      description: "文字按钮与图标按钮使用不同尺寸。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用操作；可以配合 focusableWhenDisabled 保留焦点能力。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "—",
      description: "替换根元素，例如将按钮渲染为链接。",
    },
    {
      name: "nativeButton",
      type: "boolean",
      defaultValue: "true",
      description: "render 为链接等非 button 元素时设为 false。",
    },
    {
      name: "onClick",
      type: "MouseEventHandler<HTMLButtonElement>",
      defaultValue: "—",
      description: "点击时执行应用动作。",
    },
  ],
  input: [
    {
      name: "focusEffect",
      type: "boolean",
      defaultValue: "true",
      description: "强调材质边缘并显示柔光，错误时跟随错误色；false 使用基础焦点轮廓。禁用时关闭。",
    },
    {
      name: "variant",
      type: '"glass" | "flat"',
      defaultValue: '"glass"',
      description:
        "glass 与 Button 共用玻璃染色和边缘；flat 为淡填充，无边缘反光和模糊，无外部阴影。",
    },
    {
      name: "size",
      type: '"sm" | "default" | "lg"',
      defaultValue: '"default"',
      description: "控制输入框高度、内边距和文字尺寸。",
    },
    {
      name: "htmlSize",
      type: "number",
      defaultValue: "—",
      description: "传给原生 input 的 size；不改变组件视觉尺寸。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "按 variant 选择",
      description: "完整覆盖 variant 默认材质；支持预设名或 { preset, ...参数 }。",
    },
    {
      name: "type",
      type: "React.HTMLInputTypeAttribute",
      defaultValue: '"text"（浏览器默认）',
      description: "选择文本、邮箱、日期等原生输入类型。",
    },
    {
      name: "value / defaultValue",
      type: "string | number | readonly string[]",
      defaultValue: "—",
      description: "分别用于受控和非受控输入。",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: "—",
      description: "提供输入示例，不能替代可见标签。",
    },
    {
      name: "disabled / readOnly",
      type: "boolean",
      defaultValue: "false",
      description: "分别禁用输入或允许查看但不编辑。",
    },
    {
      name: "aria-invalid",
      type: 'boolean | "grammar" | "spelling"',
      defaultValue: "—",
      description: "表达验证错误，并显示错误边界。",
    },
    {
      name: "onValueChange",
      type: "(value: string, eventDetails: Input.ChangeEventDetails) => void",
      defaultValue: "—",
      description: "Base UI 的值变化回调，直接接收输入字符串。",
    },
    {
      name: "onChange",
      type: "ChangeEventHandler<HTMLInputElement>",
      defaultValue: "—",
      description: "从 event.target.value 读取输入内容。",
    },
  ],
  select: [
    {
      name: "items",
      type: "Array<{ value: Value; label: ReactNode }> | Record<string, ReactNode> | 分组数组",
      defaultValue: "—",
      description: "提供选中值到显示文本的映射；不会自动生成列表，选项仍需用 Select.Item 声明。",
    },
    {
      name: "value / defaultValue",
      type: "Value | null；multiple=true 时 readonly Value[]",
      defaultValue: "null；multiple=true 时 []",
      description: "当前选择或初始选择。单选空值为 null；多选值为数组。",
    },
    {
      name: "multiple",
      type: "boolean",
      defaultValue: "false",
      description: "允许同时选择多个选项；value、defaultValue 和 onValueChange 随之使用数组。",
    },
    {
      name: "onValueChange",
      type: "(value: Value | null, eventDetails) => void；multiple=true 时 value: Value[]",
      defaultValue: "—",
      description: "选择值变化时调用。单选回调可能收到 null，多选回调收到选中值数组。",
    },
    {
      name: "open / defaultOpen",
      type: "boolean",
      defaultValue: "false",
      description: "受控弹层状态或初始展开状态。",
    },
    {
      name: "onOpenChange",
      type: "(open: boolean, eventDetails) => void",
      defaultValue: "—",
      description: "弹层打开或关闭时调用。",
    },
    {
      name: "disabled / readOnly",
      type: "boolean",
      defaultValue: "false",
      description: "分别禁用整个选择器，或保留查看、禁止更改。",
    },
    {
      name: "name / form / autoComplete",
      type: "string",
      defaultValue: "—",
      description: "设置隐藏表单输入的字段名、所属表单和浏览器自动填充提示。",
    },
    {
      name: "required",
      type: "boolean",
      defaultValue: "false",
      description: "要求表单提交前选择一个值。",
    },
    {
      name: "modal",
      type: "boolean",
      defaultValue: "true",
      description: "弹层打开时限制外部交互并锁定页面滚动；触屏设备遵循 Base UI 行为。",
    },
    {
      name: "highlightItemOnHover",
      type: "boolean",
      defaultValue: "true",
      description: "指针移动到选项上时是否同步键盘高亮状态。",
    },
    {
      name: "itemToStringLabel",
      type: "(value: Value) => string",
      defaultValue: "对象含 label 时使用该字段",
      description: "将选项值转换为触发器显示文本，也用于文本导航匹配。",
    },
    {
      name: "itemToStringValue",
      type: "(value: Value) => string",
      defaultValue: "对象含 value 时使用该字段",
      description: "将选项值转换为表单提交字符串。",
    },
    {
      name: "isItemEqualToValue",
      type: "(itemValue: Value, value: Value) => boolean",
      defaultValue: "Object.is",
      description: "自定义选项与当前值的比较，适用于结构相同但引用不同的对象。",
    },
  ],
  "select-trigger": [
    {
      name: "variant",
      type: '"glass" | "flat"',
      defaultValue: '"glass"',
      description: "选择触发器的默认表面配方；显式 material 会完整替换该配方。",
    },
    {
      name: "size",
      type: '"sm" | "default" | "lg"',
      defaultValue: '"default"',
      description: "控制触发器高度、内边距和文字尺寸。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "按 variant 使用 controlMaterial",
      description: "覆盖 Glass 或 Flat 的默认表面；支持材质预设或局部参数。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用触发器；根组件的 disabled 也会禁用整个选择器。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "button",
      description: "组合为其他按钮元素，同时保留 Select 的触发行为。",
    },
    {
      name: "id / aria-*",
      type: "原生按钮与无障碍属性",
      defaultValue: "—",
      description: "设置触发器标识、标签、描述和错误状态。",
    },
  ],
  "select-value": [
    {
      name: "placeholder",
      type: "ReactNode",
      defaultValue: "—",
      description: "没有选择值时显示的占位内容。",
    },
    {
      name: "children",
      type: "ReactNode | (value) => ReactNode",
      defaultValue: "items 映射出的标签",
      description: "直接提供显示内容，或根据当前值格式化内容；函数形式可汇总多选值。",
    },
  ],
  "select-content": [
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "Panel + --popover 默认填充",
      description: "设置弹层表面；显式材质替换完整默认表面。",
    },
    {
      name: "side / align",
      type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end" / "start" | "center" | "end"',
      defaultValue: '"bottom" / "center"',
      description: "控制弹层相对触发器的方向和对齐方式；空间不足时会自动调整。",
    },
    {
      name: "sideOffset / alignOffset",
      type: "number",
      defaultValue: "4 / 0",
      description: "分别调整弹层与触发器的距离、以及对齐偏移。",
    },
    {
      name: "alignItemWithTrigger",
      type: "boolean",
      defaultValue: "false",
      description:
        "默认按 side / align 定位。设为 true 时让选中项覆盖触发器，不再使用通常的方向与对齐；空间不足时自动停用覆盖模式。",
    },
    {
      name: "portalContainer",
      type: "HTMLElement | ShadowRoot | RefObject | null",
      defaultValue: "最近的 LumenProvider 容器；否则 body",
      description: "覆盖弹层挂载容器。普通用法会自动继承最近的 LumenProvider。",
    },
  ],
  "select-group": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "放入同一组的 Select.Label 与 Select.Item。",
    },
  ],
  "select-label": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "显示该选项组的标题，并自动与父 Select.Group 关联。",
    },
  ],
  "select-item": [
    {
      name: "value",
      type: "Value",
      defaultValue: "—",
      description: "选项的实际值，须与根组件 value 或 items 映射中的值对应。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: "选项文本",
      description: "键盘文本导航匹配使用的文字；省略时读取选项文本。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用单个选项。",
    },
  ],
  "select-separator": [
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      defaultValue: '"horizontal"',
      description: "设置组间分隔线方向。",
    },
  ],
  "select-scroll-up-button": [
    {
      name: "keepMounted",
      type: "boolean",
      defaultValue: "false",
      description: "列表不可滚动时仍将向上滚动指示部件保留在 DOM 中。",
    },
  ],
  "select-scroll-down-button": [
    {
      name: "keepMounted",
      type: "boolean",
      defaultValue: "false",
      description: "列表不可滚动时仍将向下滚动指示部件保留在 DOM 中。",
    },
  ],
  checkbox: [
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: '"clear"',
      description: "覆盖复选框表面；未指定时选中状态保留强调色。",
    },
    {
      name: "checked / defaultChecked",
      type: "boolean",
      defaultValue: "false",
      description: "受控勾选状态或初始状态。",
    },
    {
      name: "onCheckedChange",
      type: "(checked: boolean, eventDetails) => void",
      defaultValue: "—",
      description: "接收新的勾选值。",
    },
    {
      name: "indeterminate",
      type: "boolean",
      defaultValue: "false",
      description: "显示部分选中状态，适合多选父项。",
    },
    {
      name: "disabled / readOnly",
      type: "boolean",
      defaultValue: "false",
      description: "禁用操作或禁止修改。",
    },
    {
      name: "name / value",
      type: "string",
      defaultValue: "—",
      description: "参与原生表单提交。",
    },
    {
      name: "required",
      type: "boolean",
      defaultValue: "false",
      description: "使用原生表单必填规则。",
    },
  ],
  card: [
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "跟随 variant",
      description: "完整覆盖 variant 的默认材质；可传入预设名或 { preset, ...参数 } 局部调整。",
    },
    {
      name: "Card.variant",
      type: '"default" | "soft" | "plain"',
      defaultValue: '"default"',
      description:
        "default 使用 Panel 与中等阴影；soft 使用 Balanced 与小阴影；plain 无材质和阴影。",
    },
    {
      name: "Card.size",
      type: '"default" | "sm"',
      defaultValue: '"default"',
      description: "default 与 sm 分别使用标准和紧凑的内部间距。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "组合 Header、Content、Footer 等部分。",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "—",
      description: "用于宽度、网格与布局，不覆写颜色和字体。",
    },
    {
      name: "CardAction.children",
      type: "ReactNode",
      defaultValue: "—",
      description: "放在 CardHeader 内，作为右侧动作区域。",
    },
  ],
  badge: [
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: '"clear"',
      description: "设置标签表面材质；默认保留 variant 对应的语义文字颜色。",
    },
    {
      name: "variant",
      type: '"default" | "secondary" | "success" | "warning" | "destructive" | "outline" | "ghost" | "link"',
      defaultValue: '"default"',
      description: "区分状态与呈现层级。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "简短而明确的文字，不能仅靠颜色表达状态。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "span",
      description: "可替换底层元素，沿用 Base UI useRender。",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "—",
      description: "用于布局与间距。",
    },
  ],
  avatar: [
    {
      name: "Avatar.material",
      type: "MaterialInput",
      defaultValue: "—",
      description: "为头像圆形表面应用显式材质；图片会覆盖表面，回退内容可见材质效果。",
    },
    {
      name: "Avatar.size",
      type: '"default" | "sm" | "lg"',
      defaultValue: '"default"',
      description: "头像及分组计数的尺寸。",
    },
    {
      name: "AvatarImage.src / alt",
      type: "string",
      defaultValue: "—",
      description: "图片地址与替代文字。",
    },
    {
      name: "AvatarImage.onLoadingStatusChange",
      type: "(status) => void",
      defaultValue: "—",
      description: "状态为 idle、loading、loaded 或 error。",
    },
    {
      name: "AvatarFallback.delay",
      type: "number",
      defaultValue: "0",
      description: "延迟显示回退内容，单位毫秒。",
    },
    {
      name: "AvatarFallback.children",
      type: "ReactNode",
      defaultValue: "—",
      description: "图片不可用时显示姓名缩写等内容。",
    },
  ],
  progress: [
    {
      name: "Progress.material",
      type: "MaterialInput",
      defaultValue: "—",
      description: "为进度轨道应用显式材质；不传时保留原有轨道外观。",
    },
    {
      name: "value",
      type: "number | null",
      defaultValue: "必填",
      description: "当前值；null 表示不确定进度。",
    },
    {
      name: "min / max",
      type: "number",
      defaultValue: "0 / 100",
      description: "值的有效范围。",
    },
    {
      name: "ProgressLabel.children",
      type: "ReactNode",
      defaultValue: "—",
      description: "描述进度对应的任务。",
    },
    {
      name: "ProgressValue.children",
      type: "ReactNode | (formattedValue, value) => ReactNode",
      defaultValue: "格式化百分比",
      description: "自定义数值显示。",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "—",
      description: "设置宽度或外部布局。",
    },
  ],
  dialog: [
    {
      name: "Dialog.open / defaultOpen",
      type: "boolean",
      defaultValue: "false",
      description: "受控或初始打开状态。",
    },
    {
      name: "Dialog.onOpenChange",
      type: "(open: boolean, eventDetails) => void",
      defaultValue: "—",
      description: "打开、关闭或取消动作时的状态回调。",
    },
    {
      name: "Dialog.modal",
      type: "boolean",
      defaultValue: "true",
      description: "控制模态行为及背景交互。",
    },
    {
      name: "DialogContent.portalContainer",
      type: "HTMLElement | RefObject | null",
      defaultValue: "最近的主题容器；无 Provider 时为 body",
      description: "自动继承最近的 LumenProvider；显式传入时覆盖挂载位置。",
    },
    {
      name: "DialogContent.material",
      type: "MaterialInput",
      defaultValue: "Panel + 默认填充",
      description: "设置对话框表面材质。",
    },
    {
      name: "DialogContent.showCloseButton",
      type: "boolean",
      defaultValue: "true",
      description: "显示右上角关闭按钮。",
    },
    {
      name: "DialogFooter.showCloseButton",
      type: "boolean",
      defaultValue: "false",
      description: "在底部增加关闭按钮。",
    },
  ],
  dropdown: [
    {
      name: "open / defaultOpen",
      type: "boolean",
      defaultValue: "false",
      description: "受控菜单状态或初始展开状态。",
    },
    {
      name: "onOpenChange",
      type: "(open: boolean, eventDetails) => void",
      defaultValue: "—",
      description: "菜单打开或关闭时调用，包括 Esc、外部点击和菜单项操作。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用整个菜单及其触发器。",
    },
    {
      name: "modal",
      type: "boolean",
      defaultValue: "true",
      description: "弹层打开时限制外部交互并锁定页面滚动；触屏设备遵循 Base UI 行为。",
    },
    {
      name: "loopFocus",
      type: "boolean",
      defaultValue: "true",
      description: "方向键移动到末尾或开头时，是否循环到另一端。",
    },
    {
      name: "highlightItemOnHover",
      type: "boolean",
      defaultValue: "true",
      description: "指针移动到菜单项上时是否同步键盘高亮状态。",
    },
  ],
  "dropdown-trigger": [
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "button",
      description: "组合为 Button 或其他按钮元素，同时保留菜单触发行为。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用菜单触发器。",
    },
    {
      name: "openOnHover",
      type: "boolean",
      defaultValue: "false",
      description: "是否通过悬停打开菜单。",
    },
    {
      name: "delay / closeDelay",
      type: "number",
      defaultValue: "100 / 0",
      description: "启用 openOnHover 时，分别控制打开和关闭等待时间，单位为毫秒。",
    },
  ],
  "dropdown-content": [
    {
      name: "side / align",
      type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end" / "start" | "center" | "end"',
      defaultValue: '"bottom" / "start"',
      description: "控制弹层方向和对齐方式；空间不足时 Base UI 会自动调整方向。",
    },
    {
      name: "sideOffset / alignOffset",
      type: "number",
      defaultValue: "8 / 0",
      description: "分别调整弹层与触发器的距离、以及对齐偏移。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "Panel + --popover 默认填充",
      description: "设置菜单面板表面；显式材质会替换完整默认表面。",
    },
    {
      name: "portalContainer",
      type: "HTMLElement | ShadowRoot | RefObject | null",
      defaultValue: "最近的 LumenProvider 容器；否则 body",
      description: "覆盖弹层挂载容器。普通用法会自动继承最近的 LumenProvider。",
    },
  ],
  "dropdown-item": [
    {
      name: "color",
      type: '"default" | "danger"',
      defaultValue: '"default"',
      description: "标记普通操作或危险操作；danger 使用危险语义色。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁止该菜单项交互。",
    },
    {
      name: "closeOnClick",
      type: "boolean",
      defaultValue: "true",
      description: "激活菜单项后是否关闭菜单。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: "菜单项文本",
      description: "键盘文本导航使用的匹配文字；省略时读取菜单项文本。",
    },
    {
      name: "inset",
      type: "boolean",
      defaultValue: "false",
      description: "增加左侧缩进，用于与带图标的菜单项对齐。",
    },
    {
      name: "onClick",
      type: "MouseEventHandler<HTMLElement>",
      defaultValue: "—",
      description: "激活菜单项时执行应用提供的操作。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "div",
      description: "组合为链接等其他元素，同时保留菜单项行为。",
    },
  ],
  "dropdown-checkbox-item": [
    {
      name: "checked / defaultChecked",
      type: "boolean",
      defaultValue: "false",
      description: "受控勾选状态或初始勾选状态。",
    },
    {
      name: "onCheckedChange",
      type: "(checked: boolean, eventDetails) => void",
      defaultValue: "—",
      description: "勾选状态变化时调用。",
    },
    {
      name: "closeOnClick",
      type: "boolean",
      defaultValue: "false",
      description: "是否在切换后关闭菜单；默认保持菜单打开。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用该复选菜单项。",
    },
  ],
  "dropdown-radio-group": [
    {
      name: "value / defaultValue",
      type: "Value",
      defaultValue: "未选择",
      description: "受控值或初始值，与组内 RadioItem.value 对应。",
    },
    {
      name: "onValueChange",
      type: "(value: Value, eventDetails) => void",
      defaultValue: "—",
      description: "组内单选值变化时调用。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用组内所有单选项。",
    },
  ],
  "dropdown-radio-item": [
    {
      name: "value",
      type: "Value",
      defaultValue: "必填",
      description: "选择该项时写入 Dropdown.RadioGroup 的值。",
    },
    {
      name: "closeOnClick",
      type: "boolean",
      defaultValue: "false",
      description: "是否在选择后关闭菜单；默认保持菜单打开。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用该单选项。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: "菜单项文本",
      description: "键盘文本导航使用的匹配文字；省略时读取菜单项文本。",
    },
  ],
  "dropdown-sub": [
    {
      name: "open / defaultOpen",
      type: "boolean",
      defaultValue: "false",
      description: "受控子菜单状态或初始展开状态。",
    },
    {
      name: "onOpenChange",
      type: "(open: boolean, eventDetails) => void",
      defaultValue: "—",
      description: "子菜单打开或关闭时调用。",
    },
    {
      name: "closeParentOnEsc",
      type: "boolean",
      defaultValue: "false",
      description: "在子菜单内按 Esc 时，是否同时关闭父菜单。",
    },
  ],
  "dropdown-sub-trigger": [
    {
      name: "openOnHover",
      type: "boolean",
      defaultValue: "true",
      description: "是否通过悬停展开子菜单。",
    },
    {
      name: "delay / closeDelay",
      type: "number",
      defaultValue: "100 / 0",
      description: "悬停展开和关闭的等待时间，单位为毫秒。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用该子菜单触发项。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: "菜单项文本",
      description: "键盘文本导航使用的匹配文字；省略时读取菜单项文本。",
    },
  ],
  "dropdown-sub-content": [
    {
      name: "side / align",
      type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end" / "start" | "center" | "end"',
      defaultValue: '"right" / "start"',
      description: "控制子菜单相对触发项的方向和对齐方式。",
    },
    {
      name: "sideOffset / alignOffset",
      type: "number",
      defaultValue: "4 / -6",
      description: "分别调整子菜单与触发项的距离、以及对齐偏移。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "Panel + --popover 默认填充",
      description: "单独设置子菜单面板；不自动继承主菜单的显式材质。",
    },
    {
      name: "portalContainer",
      type: "HTMLElement | ShadowRoot | RefObject | null",
      defaultValue: "最近的 LumenProvider 容器；否则 body",
      description: "覆盖子菜单弹层挂载容器。",
    },
  ],
  "dropdown-portal": [
    {
      name: "container",
      type: "HTMLElement | ShadowRoot | RefObject | null",
      defaultValue: "最近的 LumenProvider 容器；否则 body",
      description: "指定 portal 挂载容器。Dropdown.Content 已内置 portal，一般无需手动包裹。",
    },
    {
      name: "keepMounted",
      type: "boolean",
      defaultValue: "false",
      description: "菜单隐藏时是否继续将 portal 保留在 DOM 中。",
    },
  ],
  "dropdown-group": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "放入该分组的 Dropdown.Label 与菜单项。",
    },
  ],
  "dropdown-label": [
    {
      name: "inset",
      type: "boolean",
      defaultValue: "false",
      description: "为分组标题增加与图标菜单项一致的左侧缩进。",
    },
  ],
  "dropdown-shortcut": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "显示快捷键文字提示；该部件不注册或执行快捷键。",
    },
  ],
  "dropdown-separator": [
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      defaultValue: '"horizontal"',
      description: "设置分隔线方向。",
    },
  ],
  field: [
    {
      name: "Field.material",
      type: "MaterialInput",
      defaultValue: "—",
      description: "为单个字段组合应用显式表面材质。",
    },
    {
      name: "Field.orientation",
      type: '"vertical" | "horizontal" | "responsive"',
      defaultValue: '"vertical"',
      description: "垂直、水平或随容器调整的布局。",
    },
    {
      name: "Field.data-invalid",
      type: "boolean",
      defaultValue: "false",
      description: "标记整组字段无效；控件同时使用 aria-invalid。",
    },
    {
      name: "Field.data-disabled",
      type: "boolean",
      defaultValue: "false",
      description: "标记禁用字段；控件同时设置 disabled。",
    },
    {
      name: "FieldLegend.variant",
      type: '"legend" | "label"',
      defaultValue: '"legend"',
      description: "区分字段集标题与标签式呈现。",
    },
    {
      name: "FieldError.errors",
      type: "Array<{ message?: string } | undefined>",
      defaultValue: "—",
      description: "去重并展示验证错误信息。",
    },
    {
      name: "FieldError.children",
      type: "ReactNode",
      defaultValue: "—",
      description: "直接传入的错误信息优先显示。",
    },
  ],
  label: [
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "—",
      description: "为标签文字应用显式表面材质；默认保留纯文本样式。",
    },
    {
      name: "htmlFor",
      type: "string",
      defaultValue: "—",
      description: "对应输入控件的 id。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "可见字段名称。",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "—",
      description: "用于布局。",
    },
  ],
  separator: [
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "—",
      description: "为分隔线应用显式材质；不传时保持标准分隔线。",
    },
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      defaultValue: '"horizontal"',
      description: "分隔方向；垂直时外层需提供高度。",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "—",
      description: "控制布局尺寸与间距。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "div",
      description: "继承 Base UI 的元素组合能力。",
    },
  ],
  empty: [
    {
      name: "Empty.material",
      type: "MaterialInput",
      defaultValue: "—",
      description: "为完整空状态区域应用显式材质。",
    },
    {
      name: "Empty.children",
      type: "ReactNode",
      defaultValue: "—",
      description: "组合标题、说明、图形与动作区域。",
    },
    {
      name: "EmptyMedia.variant",
      type: '"default" | "icon"',
      defaultValue: '"default"',
      description: "原始媒体或带底色的图标区域。",
    },
    {
      name: "EmptyTitle.children",
      type: "ReactNode",
      defaultValue: "—",
      description: "简短描述空状态。",
    },
    {
      name: "EmptyDescription.children",
      type: "ReactNode",
      defaultValue: "—",
      description: "说明原因或下一步。",
    },
    {
      name: "EmptyContent.children",
      type: "ReactNode",
      defaultValue: "—",
      description: "放入可实际执行的操作。",
    },
  ],
  tabs: [
    {
      name: "Tabs.value / defaultValue",
      type: "TabValue",
      defaultValue: "0（Base UI 默认）",
      description: "受控值或初始选中值，建议显式设置。",
    },
    {
      name: "Tabs.onValueChange",
      type: "(value, eventDetails) => void",
      defaultValue: "—",
      description: "提供新值、原因及切换方向。",
    },
    {
      name: "Tabs.orientation",
      type: '"horizontal" | "vertical"',
      defaultValue: '"horizontal"',
      description: "标签页排列方向。",
    },
    {
      name: "TabsList.variant",
      type: '"default" | "line"',
      defaultValue: '"default"',
      description: "分段胶囊或下划线样式。",
    },
    {
      name: "TabsList.material",
      type: "MaterialInput",
      defaultValue: "Balanced + 默认填充；line 无材质",
      description: "设置标签列表表面材质。",
    },
    {
      name: "TabsTrigger.value",
      type: "TabValue",
      defaultValue: "必填",
      description: "与对应 Content 的 value 相同。",
    },
    {
      name: "TabsTrigger.disabled",
      type: "boolean",
      defaultValue: "false",
      description: "不可用的标签。",
    },
    {
      name: "TabsContent.value",
      type: "TabValue",
      defaultValue: "必填",
      description: "指定面板与标签的对应关系。",
    },
  ],
  table: [
    {
      name: "Table.material",
      type: "MaterialInput",
      defaultValue: "—",
      description: "为表格本身应用显式材质；不传时保留原有表格外观。",
    },
    {
      name: "Table.children",
      type: "ReactNode",
      defaultValue: "—",
      description: "组合 Header、Body、Footer、Caption。",
    },
    {
      name: "TableHead.scope",
      type: '"col" | "row" | "colgroup" | "rowgroup"',
      defaultValue: "—",
      description: "表头的对应范围。",
    },
    {
      name: "TableCell.colSpan / rowSpan",
      type: "number",
      defaultValue: "1（浏览器默认）",
      description: "合并单元格。",
    },
    {
      name: "TableRow.data-state",
      type: "string",
      defaultValue: "—",
      description: "使用 selected 标记已选中行。",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "—",
      description: "控制宽度、对齐和布局。",
    },
  ],
  chart: [
    {
      name: "ChartContainer.material",
      type: "MaterialInput",
      defaultValue: "—",
      description: "为图表区域应用显式材质；不传时保留透明背景。",
    },
    {
      name: "ChartContainer.config",
      type: "ChartConfig",
      defaultValue: "必填",
      description: "按数据 key 定义 label、icon，以及 color 或亮暗 theme。",
    },
    {
      name: "ChartContainer.children",
      type: "ResponsiveContainer children",
      defaultValue: "必填",
      description: "放入 Recharts 的图表根组件。",
    },
    {
      name: "ChartContainer.initialDimension",
      type: "{ width: number; height: number }",
      defaultValue: "{ width: 320, height: 200 }",
      description: "图表测量前的初始尺寸。",
    },
    {
      name: "ChartTooltipContent.indicator",
      type: '"dot" | "line" | "dashed"',
      defaultValue: '"dot"',
      description: "提示中数据系列的标记。",
    },
    {
      name: "ChartTooltipContent.hideLabel / hideIndicator",
      type: "boolean",
      defaultValue: "false",
      description: "隐藏提示标签或标记。",
    },
    {
      name: "ChartLegendContent.hideIcon",
      type: "boolean",
      defaultValue: "false",
      description: "隐藏图例图标。",
    },
  ],
} satisfies Record<string, PropDefinition[]>;
export type ComponentName = keyof typeof componentProps;
