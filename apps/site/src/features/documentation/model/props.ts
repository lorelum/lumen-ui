export interface PropDefinition {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}
export const componentProps = {
  breadcrumb: [
    {
      name: "aria-label",
      type: "string",
      defaultValue: '"面包屑导航"',
      description: "导航区域名称；页面存在多个面包屑时用不同名称区分。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "通常放置 Breadcrumb.List。",
    },
  ],
  "breadcrumb-list": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "有序列表中的 Item 与 Separator；默认允许换行。",
    },
  ],
  "breadcrumb-item": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "一个层级，可放 Link、Page 或省略菜单。",
    },
  ],
  "breadcrumb-link": [
    {
      name: "href",
      type: "string",
      defaultValue: "—",
      description: "默认锚点的目标地址，由应用提供。",
    },
    {
      name: "target",
      type: "string",
      defaultValue: "—",
      description: "原生链接的打开位置。",
    },
    {
      name: "rel",
      type: "string",
      defaultValue: "—",
      description: "原生链接关系与安全属性。",
    },
    {
      name: "onClick",
      type: "MouseEventHandler<HTMLAnchorElement>",
      defaultValue: "—",
      description: "保留点击事件；演示中阻止默认跳转后更新本地路径。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "—",
      description: "替换锚点为 Router Link 或其他真实元素；组件合并属性、事件与 ref。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "链接文字及可选图标。",
    },
  ],
  "breadcrumb-page": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: '当前项名称及可选图标，固定 aria-current="page"。',
    },
  ],
  "breadcrumb-separator": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "方向箭头",
      description: "自定义装饰分隔内容；部件固定 aria-hidden，不参与路径朗读。",
    },
  ],
  "breadcrumb-ellipsis": [
    {
      name: "aria-label",
      type: "string",
      defaultValue: '"显示更多层级"',
      description: "为省略按钮提供可访问名称。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "省略号图标",
      description: "替换按钮内容；仍需提供可读名称。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "Clear",
      description: "替换省略按钮材质，不影响路径或菜单。",
    },
    {
      name: "variant",
      type: '"solid" | "glass" | "clear" | "flat"',
      defaultValue: '"clear"',
      description: "沿用 Button 的表面样式。",
    },
    {
      name: "color",
      type: "ButtonColor",
      defaultValue: '"default"',
      description: "共享语义或 CSS 染色，实例 tint 优先。",
    },
    {
      name: "size",
      type: 'ButtonProps["size"]',
      defaultValue: '"icon-xs"',
      description: "沿用 Button 的尺寸。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用省略按钮。",
    },
    {
      name: "onClick",
      type: 'ButtonProps["onClick"]',
      defaultValue: "—",
      description: "原生按钮点击；组合 Dropdown.Trigger 时由 Primitive 处理展开。",
    },
    {
      name: "render",
      type: 'ButtonProps["render"]',
      defaultValue: "—",
      description: "沿用 Button 的真实元素替换能力。",
    },
  ],

  drawer: [
    {
      name: "side",
      type: '"top" | "right" | "bottom" | "left"',
      defaultValue: '"right"',
      description: "位置、进入退出与滑动关闭方向。",
    },
    {
      name: "open / defaultOpen",
      type: "boolean",
      defaultValue: "false",
      description: "受控或初始展开状态。",
    },
    {
      name: "onOpenChange",
      type: "(open, details) => void",
      defaultValue: "—",
      description: "展开变化；details.reason 标识原因，details.cancel() 可取消。",
    },
    {
      name: "onOpenChangeComplete",
      type: "(open: boolean) => void",
      defaultValue: "—",
      description: "开关动画完成后回调。",
    },
    {
      name: "modal",
      type: 'boolean | "trap-focus"',
      defaultValue: "true",
      description: "true 锁定焦点、页面滚动并显示遮罩；false 允许页面交互。",
    },
    {
      name: "disablePointerDismissal",
      type: "boolean",
      defaultValue: "false",
      description: "禁止外部点击关闭；Escape 不受此属性影响。",
    },
  ],
  "drawer-trigger": [
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "button",
      description: "组合 Button 或自定义触发器。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁止打开。",
    },
  ],
  "drawer-content": [
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "中性 Panel",
      description: "替换面板材质，保留 lg 阴影；显式 tint 优先。",
    },
    {
      name: "color",
      type: "MaterialColor",
      defaultValue: '"default"',
      description: "语义色或 CSS 颜色的共享染色。",
    },
    {
      name: "scrollBehavior",
      type: '"inside" | "outside"',
      defaultValue: '"inside"',
      description: "正文独立滚动或整面板滚动。",
    },
    {
      name: "showCloseButton",
      type: "boolean",
      defaultValue: "true",
      description: "是否显示右上角默认关闭按钮。",
    },
    {
      name: "initialFocus / finalFocus",
      type: "boolean | RefObject | function",
      defaultValue: "Primitive 默认行为",
      description: "打开聚焦首个可操作元素；关闭返回触发器，可指定目标。",
    },
    {
      name: "portalContainer",
      type: "HTMLElement | RefObject | null",
      defaultValue: "最近主题容器",
      description: "指定浮层挂载位置。",
    },
    {
      name: "className / style",
      type: "value | (state) => value",
      defaultValue: "—",
      description: "调整面板宽高等；保留 Primitive 状态回调。",
    },
  ],
  "drawer-header": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "标题和描述；自动为默认关闭按钮留出空间。",
    },
  ],
  "drawer-title": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "为面板提供可访问名称。",
    },
  ],
  "drawer-description": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "与面板关联的辅助说明。",
    },
  ],
  "drawer-body": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "正文与长内容，inside 时独立滚动；允许鼠标选择文本。",
    },
  ],
  "drawer-footer": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "底部操作。",
    },
    {
      name: "showCloseButton",
      type: "boolean",
      defaultValue: "false",
      description: "追加通用关闭按钮。",
    },
  ],
  "drawer-close": [
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "button",
      description: "组合自定义关闭按钮。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用该关闭入口。",
    },
  ],
  citation: [
    {
      name: "open / defaultOpen",
      type: "boolean",
      defaultValue: "— / false",
      description: "受控展开状态或初始展开状态。默认非模态，不会锁定页面交互。",
    },
    {
      name: "onOpenChange",
      type: "(open: boolean, eventDetails) => void",
      defaultValue: "—",
      description: "面板请求展开或关闭时调用；受控状态由调用方更新。",
    },
    {
      name: "modal",
      type: 'boolean | "trap-focus"',
      defaultValue: "false",
      description: 'false 保持非模态；true 或 "trap-focus" 按对应模式限制外部交互或焦点。',
    },
    {
      name: "其余 Base UI Root 属性",
      type: "CitationProps<Payload>",
      defaultValue: "沿用 Base UI 默认值",
      description: "继续支持 Base UI Popover.Root 的其他属性。",
    },
    {
      name: "children",
      type: 'CitationProps<Payload>["children"]',
      defaultValue: "—",
      description:
        "组合 Citation.Trigger 和 Citation.Content；支持普通内容或读取 payload 的渲染函数。",
    },
  ],
  "citation-trigger": [
    {
      name: "index",
      type: "string | number",
      defaultValue: "必填",
      description: "调用方提供的来源编号或短标签；默认显示为 [编号]，不自动编号。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "[index]",
      description: "替换可见编号或短标签。",
    },
    {
      name: "aria-label",
      type: "string",
      defaultValue: "引用 {index}",
      description: "覆盖可访问名称，可补充具体来源标题。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "button",
      description: "替换触发器元素，常用于组合 Button。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁止此触发器打开面板。",
    },
    {
      name: "className / style / ref / 原生属性",
      type: "CitationTriggerProps<Payload>",
      defaultValue: "—",
      description: "沿用 Base UI Trigger 属性并作用于真实触发元素。",
    },
  ],
  "citation-content": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "面板内容；可组合 Citation.Title、Citation.Description 和 Citation.Close。",
    },
    {
      name: "side / align",
      type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end" / "start" | "center" | "end"',
      defaultValue: '"bottom" / "center"',
      description: "设置面板相对触发器的方向和对齐方式；空间不足时自动避让。",
    },
    {
      name: "sideOffset / alignOffset",
      type: 'CitationContentProps["sideOffset"] / CitationContentProps["alignOffset"]',
      defaultValue: "8 / 0",
      description: "可用固定像素值或定位函数调整面板与触发器的距离、以及沿对齐方向的偏移。",
    },
    {
      name: "showArrow",
      type: "boolean",
      defaultValue: "false",
      description: "显示指向触发器的材质箭头。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "中性 Panel",
      description: "替换面板材质，沿用主题的中等阴影。",
    },
    {
      name: "portalContainer",
      type: 'CitationContentProps["portalContainer"]',
      defaultValue: "最近的 LumenProvider portal 容器；否则 body",
      description: "指定浮层的挂载位置。",
    },
    {
      name: "collisionBoundary / collisionPadding",
      type: 'CitationContentProps["collisionBoundary"] / CitationContentProps["collisionPadding"]',
      defaultValue: "clipping ancestors / 8",
      description: "设置碰撞边界及边界内保留的间距。",
    },
    {
      name: "initialFocus / finalFocus",
      type: 'CitationContentProps["initialFocus"] / CitationContentProps["finalFocus"]',
      defaultValue: "—",
      description: "控制面板打开时的初始焦点和关闭后的焦点恢复目标。",
    },
    {
      name: "render / className / style / ref",
      type: "CitationContentProps",
      defaultValue: "div / —",
      description: "替换面板元素或设置状态样式，ref 访问实际 Citation 元素。",
    },
  ],
  "citation-title": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "面板标题；同时为辅助技术提供弹出内容的名称。",
    },
    {
      name: "className / style / ref / 原生属性",
      type: "CitationTitleProps",
      defaultValue: "—",
      description: "沿用 Base UI Title 属性并设置标题样式。",
    },
  ],
  "citation-description": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "为弹出面板提供补充说明。",
    },
    {
      name: "className / style / ref / 原生属性",
      type: "CitationDescriptionProps",
      defaultValue: "—",
      description: "沿用 Base UI Description 属性并设置说明样式。",
    },
  ],
  "citation-close": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "关闭操作的可见内容。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "button",
      description: "组合关闭操作与 Button；Citation 不会自动添加关闭按钮。",
    },
    {
      name: "className / style / ref / 原生属性",
      type: "CitationCloseProps",
      defaultValue: "—",
      description: "沿用 Base UI Close 属性并作用于关闭控件。",
    },
  ],
  "citation-link": [
    {
      name: "index",
      type: "string | number",
      defaultValue: "必填",
      description: "调用方提供的来源编号或短标签；默认显示为 [编号]，不自动编号。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "[index]",
      description: "替换可见编号或短标签。",
    },
    {
      name: "aria-label",
      type: "string",
      defaultValue: "引用 {index}",
      description: "覆盖可访问名称，可补充具体来源标题。",
    },
    {
      name: "href / target / rel",
      type: "原生 anchor 属性",
      defaultValue: "—",
      description: "指定目标地址、打开方式与链接关系；href 可指向页内 id。",
    },
    {
      name: "onClick",
      type: "MouseEventHandler<HTMLAnchorElement>",
      defaultValue: "—",
      description: "可由调用方阻止默认跳转并定位或展示对应依据。",
    },
    {
      name: "className / style / ref / 原生属性",
      type: "CitationLinkProps",
      defaultValue: "—",
      description: "传递给真实 a 元素；不要求 Citation 根组件，不提供 render。",
    },
  ],
  attachment: [
    {
      name: "data",
      type: "AttachmentData",
      description:
        "文件数据：name 必填，type（MIME）、size（字节）、previewUrl 可选；原生 File 结构兼容。",
      defaultValue: "必填",
    },
    {
      name: "variant",
      type: '"card" | "chip" | "thumbnail"',
      defaultValue: '"card"',
      description:
        "Card 展示文件信息；Chip 为紧凑文件标签；Thumbnail 为独立方形图片。由应用选择形态与排列。",
    },
    {
      name: "status",
      type: '"ready" | "uploading" | "complete" | "error"',
      description: "受控上传状态；ready 不显示状态，组件不发起请求。",
      defaultValue: '"ready"',
    },
    {
      name: "progress",
      type: "number",
      description: "上传百分比，显示范围 0–100；省略时显示不确定进度。",
      defaultValue: "—",
    },
    {
      name: "error",
      type: "string",
      description: "error 状态下的可读错误消息。",
      defaultValue: '"上传失败"',
    },
    {
      name: "size",
      type: '"sm" | "default"',
      description: "调整缩略图、间距和内边距。",
      defaultValue: '"default"',
    },
    {
      name: "color",
      type: "MaterialColor",
      description: "共享表面染色，支持语义色与 CSS 颜色。",
      defaultValue: '"default"',
    },
    {
      name: "material",
      type: "MaterialInput",
      description:
        "替换默认 Glass 表面；显式 tint 优先于 color。Thumbnail 图片只在加载或失败占位时绘制表面，成功后保留原图。",
      defaultValue: "中性 Glass",
    },
    {
      name: "onRemove",
      type: "() => void",
      description:
        "提供后可在悬停或附件内部获得焦点时显示悬浮移除按钮；信息卡与标签稳定预留空间，不遮挡文件名、不改变布局。调用方负责更新附件列表。",
      defaultValue: "—",
    },
    {
      name: "onOpen",
      type: "() => void",
      description:
        "显式提供后附件主体变为可聚焦按钮；图片查看或文件打开由应用处理，普通文件默认无动作。",
      defaultValue: "—",
    },
    {
      name: "children",
      type: "ReactNode",
      description: "替换完整默认内容，使用点式部件自定义布局。",
      defaultValue: "—",
    },
    {
      name: "ref / className / style / aria-*",
      type: "原生 div 属性",
      description: "传给部件真实容器；布局和无障碍描述由调用方配置。",
      defaultValue: "—",
    },
  ],
  "attachment-preview": [
    {
      name: "children",
      type: "ReactNode",
      description:
        "替换缩略图或文件类型图标；图片加载与失败回退由 Image 处理。嵌在 Open 中不产生嵌套按钮。",
      defaultValue: "—",
    },
    {
      name: "ref / className / style / aria-*",
      type: "原生 div 属性",
      description: "传给部件真实容器；布局和无障碍描述由调用方配置。",
      defaultValue: "—",
    },
  ],
  "attachment-details": [
    {
      name: "children",
      type: "ReactNode",
      description: "文件信息布局区域，通常放入 Name、Meta、Status。",
      defaultValue: "—",
    },
    {
      name: "ref / className / style / aria-*",
      type: "原生 div 属性",
      description: "传给部件真实容器；布局和无障碍描述由调用方配置。",
      defaultValue: "—",
    },
  ],
  "attachment-name": [
    {
      name: "children",
      type: "ReactNode",
      description: "覆盖文件名；默认 title 保留完整文件名。",
      defaultValue: "—",
    },
    {
      name: "title",
      type: "string",
      description: "覆盖悬停时显示的完整名称。",
      defaultValue: "—",
    },
    {
      name: "ref / className / style / aria-*",
      type: "原生 div 属性",
      description: "传给部件真实容器；布局和无障碍描述由调用方配置。",
      defaultValue: "—",
    },
  ],
  "attachment-meta": [
    {
      name: "children",
      type: "ReactNode",
      description: "覆盖默认类型与大小；默认优先显示扩展名，其次 MIME。",
      defaultValue: "—",
    },
    {
      name: "ref / className / style / aria-*",
      type: "原生 div 属性",
      description: "传给部件真实容器；布局和无障碍描述由调用方配置。",
      defaultValue: "—",
    },
  ],
  "attachment-status": [
    {
      name: "children",
      type: "ReactNode",
      description: "覆盖状态内容；默认 ready 时不渲染，其他状态带 role=status。",
      defaultValue: "—",
    },
    {
      name: "ref / className / style / aria-*",
      type: "原生 div 属性",
      description: "传给部件真实容器；布局和无障碍描述由调用方配置。",
      defaultValue: "—",
    },
  ],
  "attachment-remove": [
    {
      name: "onClick",
      type: 'ButtonProps["onClick"]',
      description: "先执行按钮回调，未 preventDefault 时调用根 onRemove。",
      defaultValue: "—",
    },
    {
      name: "disabled",
      type: "boolean",
      description: "禁用移除操作。",
      defaultValue: "false",
    },
    {
      name: "aria-label",
      type: "string",
      description: "可覆盖默认“移除 文件名”。",
      defaultValue: "—",
    },
    {
      name: "children",
      type: "ReactNode",
      description: "覆盖默认移除图标。",
      defaultValue: "—",
    },
    {
      name: "variant / color / size / material",
      type: "ButtonProps",
      description:
        "沿用 Button 外观能力；缩略图默认 Glass，其余形态默认 Flat，颜色 default、尺寸 icon-xs。",
      defaultValue: "—",
    },
    {
      name: "ref / render / className / style",
      type: "ButtonProps",
      description: "传给真实 Button，保留 Base UI 的原生按钮与自定义渲染能力。",
      defaultValue: "—",
    },
  ],
  "attachment-open": [
    {
      name: "onClick",
      type: 'ButtonPrimitive.Props["onClick"]',
      description: "先执行部件回调，未 preventDefault 时调用根 onOpen。",
      defaultValue: "—",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用打开操作。",
    },
    {
      name: "aria-label",
      type: "string",
      description: "默认“打开 文件名”，可显式替换。",
      defaultValue: "—",
    },
    {
      name: "children",
      type: "ReactNode",
      description: "将 Preview 与 Details 放在同一打开区域内；Remove 作为兄弟部件放置。",
      defaultValue: "—",
    },
    {
      name: "ref / render / className / style",
      type: "ButtonPrimitive.Props",
      description: "保留 Base UI 按钮与函数样式属性；外观沿用根附件表面。",
      defaultValue: "—",
    },
  ],
  image: [
    {
      name: "src",
      type: "string",
      defaultValue: "—",
      description: "原生图片地址；省略且无 srcSet 时显示失败占位。",
    },
    {
      name: "alt",
      type: "string",
      defaultValue: "必填",
      description: "图片描述；装饰图片使用空字符串。失败时仍提供描述。",
    },
    {
      name: "width",
      type: "number | string",
      defaultValue: "—",
      description: "原生图片宽度，并作为外框宽度；不超过可用容器宽度。",
    },
    {
      name: "height",
      type: "number | string",
      defaultValue: "—",
      description: "原生图片高度；与 width 一起预留比例。",
    },
    {
      name: "aspectRatio",
      type: 'CSSProperties["aspectRatio"]',
      defaultValue: "—",
      description: "覆盖外框预留比例，例如 16 / 9。",
    },
    {
      name: "fit",
      type: '"cover" | "contain" | "fill" | "none" | "scale-down"',
      defaultValue: '"cover"',
      description: "映射原生 object-fit，控制图片如何填充预留区域。",
    },
    {
      name: "objectPosition",
      type: 'CSSProperties["objectPosition"]',
      defaultValue: "浏览器默认（50% 50%）",
      description:
        "Cover 裁切位置，接受 center、top、百分比等 CSS 位置语法；style.objectPosition 可覆盖。",
    },
    {
      name: "radius",
      type: '"none" | "sm" | "md" | "lg" | "xl" | "full"',
      defaultValue: '"xl"',
      description: "图片与占位表面共用的圆角；containerProps 可进一步定制外框。",
    },
    {
      name: "fallbackSrc",
      type: "string",
      defaultValue: "—",
      description:
        "主资源失败后尝试一次的备用地址；备用请求不沿用 srcSet/sizes，失败后显示 fallback。无主地址时直接使用。",
    },
    {
      name: "fallback",
      type: "ReactNode",
      defaultValue: "ImageOff 图标",
      description: "图片及备用资源都无法显示时的内容；null 只保留占位材质壳。",
    },
    {
      name: "loadingFallback",
      type: "ReactNode",
      defaultValue: "Skeleton",
      description: "加载过程的占位内容，与失败内容共用材质壳；null 关闭默认 Skeleton。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "中性 Panel",
      description: "替换加载和失败占位的共享表面；图片加载成功后移除材质，不遮盖图片内容。",
    },
    {
      name: "disableAnimation",
      type: "boolean",
      defaultValue: "false",
      description: "关闭图片淡入和默认 Skeleton 脉冲；系统减少动态效果时也不播放。",
    },
    {
      name: "onStatusChange",
      type: '(status: "loading" | "loaded" | "error") => void',
      defaultValue: "—",
      description:
        "报告初始、资源变化和缓存完成后的真实展示状态；回调身份变化不会重复报告同一状态。",
    },
    {
      name: "containerProps",
      type: 'ComponentProps<"div">',
      defaultValue: "—",
      description:
        "外框的 className、style、ref、事件和无障碍属性；容器布局、响应式宽度在这里配置，不转发给 img。",
    },
    {
      name: "loading",
      type: '"eager" | "lazy"',
      defaultValue: "浏览器默认",
      description: "沿用原生加载策略；lazy 适合非首屏图片。",
    },
    {
      name: "decoding",
      type: '"sync" | "async" | "auto"',
      defaultValue: "浏览器默认",
      description: "原生图片解码提示。",
    },
    {
      name: "srcSet",
      type: "string",
      defaultValue: "—",
      description: "原生响应式图片候选地址。",
    },
    {
      name: "sizes",
      type: "string",
      defaultValue: "—",
      description: "配合 srcSet 指定显示宽度条件。",
    },
    {
      name: "fetchPriority",
      type: '"high" | "low" | "auto"',
      defaultValue: "浏览器默认",
      description: "原生资源获取优先级提示。",
    },
    {
      name: "crossOrigin",
      type: '"anonymous" | "use-credentials"',
      defaultValue: "—",
      description: "原生跨源图片请求模式。",
    },
    {
      name: "referrerPolicy",
      type: "HTMLAttributeReferrerPolicy",
      defaultValue: "浏览器默认",
      description: "原生图片请求的 referrer 策略。",
    },
    {
      name: "onLoad",
      type: "ReactEventHandler<HTMLImageElement>",
      defaultValue: "—",
      description: "实际图片加载成功后调用，内部同步结束占位。",
    },
    {
      name: "onError",
      type: "ReactEventHandler<HTMLImageElement>",
      defaultValue: "—",
      description: "每次真实图片请求失败时调用；包括主资源失败后使用备用图片，不会被内部恢复吞掉。",
    },
    {
      name: "draggable",
      type: "boolean",
      defaultValue: "浏览器默认",
      description: "原生图片拖动能力；false 可阻止浏览器拖出图片。",
    },
    {
      name: "title / id / aria-* / 原生事件",
      type: "原生 img 属性",
      defaultValue: "—",
      description: "传给真实 img。点击放大时组合 Image.Preview，普通 Image 不自行添加按钮语义。",
    },
    {
      name: "className / style",
      type: "string / CSSProperties",
      defaultValue: "—",
      description: "应用于真实 img；外框布局使用 containerProps。",
    },
    {
      name: "ref",
      type: "Ref<HTMLImageElement>",
      defaultValue: "—",
      description: "指向真实图片节点。",
    },
  ],
  "image-preview": [
    {
      name: "src",
      type: "string",
      defaultValue: "必填",
      description: "原图地址，可独立于缩略图；空地址时不打开预览。",
    },
    {
      name: "alt",
      type: "string",
      defaultValue: "必填",
      description: "原图描述，同时用于预览与触发器的可访问名称。",
    },
    {
      name: "width",
      type: "number",
      defaultValue: "—",
      description: "原图像素宽度，用于计算图片布局与缩放。",
    },
    {
      name: "height",
      type: "number",
      defaultValue: "—",
      description: "原图像素高度，与 width 配合使用。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "非交互缩略图，内部生成可聚焦的放大按钮。省略时只渲染受控预览层。",
    },
    {
      name: "open",
      type: "boolean",
      defaultValue: "—",
      description: "控制打开状态；与 onOpenChange 配合，也可用于 Attachment 的 onOpen。",
    },
    {
      name: "defaultOpen",
      type: "boolean",
      defaultValue: "false",
      description: "非受控模式的初始打开状态。",
    },
    {
      name: "onOpenChange",
      type: "(open: boolean) => void",
      defaultValue: "—",
      description: "打开或完成关闭过渡时通知调用方；受控模式由调用方更新 open。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用内置缩略图触发器，不改变外部受控状态。",
    },
    {
      name: "portalContainer",
      type: "HTMLElement",
      defaultValue: "最近主题容器",
      description: "显式指定预览挂载位置；默认继承最近 LumenProvider。",
    },
    {
      name: "triggerProps",
      type: 'Omit<ButtonPrimitive.Props, "children">',
      defaultValue: "—",
      description:
        "内置透明触发器的 ref、事件、无障碍、render、className 与 style；阻止默认点击可取消打开。",
    },
  ],
  combobox: [
    {
      name: "items",
      type: "readonly Item[] | 分组数组",
      description: "用于过滤与生成集合；搭配 List 的函数 children。",
      defaultValue: "—",
    },
    {
      name: "multiple",
      type: "boolean",
      description: "启用多选，值与回调使用数组。",
      defaultValue: "false",
    },
    {
      name: "value / defaultValue",
      type: "Value | null | readonly Value[]",
      description: "受控值 / 初始选中值；单选清空为 null。",
      defaultValue: "—",
    },
    {
      name: "onValueChange",
      type: "(value, details) => void",
      description: "选择或清空时回调，details 保留触发原因。",
      defaultValue: "—",
    },
    {
      name: "inputValue / defaultInputValue",
      type: "string",
      description: "受控 / 初始搜索文字，与选择值独立。",
      defaultValue: "—",
    },
    {
      name: "onInputValueChange",
      type: "(text, details) => void",
      description: "搜索文字发生变化时回调。",
      defaultValue: "—",
    },
    {
      name: "filter",
      type: "((item, query, itemToString) => boolean) | null",
      description: "自定义匹配规则；null 保留外部返回结果。",
      defaultValue: "内置文本匹配",
    },
    {
      name: "open / defaultOpen",
      type: "boolean",
      description: "受控 / 初始弹层展开状态。",
      defaultValue: "false",
    },
    {
      name: "onOpenChange",
      type: "(open, details) => void",
      description: "弹层状态变化。",
      defaultValue: "—",
    },
    {
      name: "disabled / readOnly",
      type: "boolean",
      description: "禁用所有交互 / 禁止更改选择与查询。",
      defaultValue: "false",
    },
    {
      name: "name / form",
      type: "string",
      description: "隐藏表单字段的名称 / 关联表单 id。",
      defaultValue: "—",
    },
    {
      name: "required",
      type: "boolean",
      description: "由 Field/Form 处理必填校验。",
      defaultValue: "false",
    },
    {
      name: "autoComplete",
      type: "string",
      description: "浏览器自动填充提示。",
      defaultValue: "—",
    },
    {
      name: "autoHighlight",
      type: "boolean",
      description: "过滤时自动高亮第一个匹配项。",
      defaultValue: "false",
    },
    {
      name: "itemToStringLabel",
      type: "(value) => string",
      description: "对象值显示文本；{ value, label } 自动使用 label。",
      defaultValue: "—",
    },
    {
      name: "itemToStringValue",
      type: "(value) => string",
      description: "对象值提交文本；{ value, label } 自动使用 value。",
      defaultValue: "—",
    },
    {
      name: "isItemEqualToValue",
      type: "(item, value) => boolean",
      description: "按稳定标识比较重新创建的对象。",
      defaultValue: "Object.is",
    },
  ],
  "combobox-control": [
    {
      name: "variant",
      type: '"glass" | "flat"',
      description: "共同表面的控件样式，Flat 无外部阴影。",
      defaultValue: '"glass"',
    },
    {
      name: "size",
      type: '"sm" | "default" | "lg"',
      description: "共同表面最小高度，多选换行时自然增长。",
      defaultValue: '"default"',
    },
    {
      name: "material",
      type: "MaterialInput",
      description: "替换默认控件材质。",
      defaultValue: "controlMaterial(variant)",
    },
    {
      name: "children",
      type: "ReactNode",
      description: "组合 Input、Trigger、Clear 或 Chips。",
      defaultValue: "—",
    },
    {
      name: "className / style / render / ref",
      type: "Base UI InputGroup 属性",
      description: "作用于真实表面 div；状态函数可读 disabled、readOnly、open 等。",
      defaultValue: "—",
    },
  ],
  "combobox-input": [
    {
      name: "placeholder",
      type: "string",
      description: "未输入时的提示文字。",
      defaultValue: "—",
    },
    {
      name: "id / aria-label / aria-labelledby",
      type: "string",
      description: "输入的标签关联；也可组合 Field.Label。",
      defaultValue: "—",
    },
    {
      name: "disabled",
      type: "boolean",
      description: "禁用输入；整个控件禁用请放在根组件。",
      defaultValue: "false",
    },
    {
      name: "size",
      type: "number",
      description: "原生输入显示字符宽度；视觉尺寸配置在 Control。",
      defaultValue: "—",
    },
    {
      name: "autoFocus",
      type: "boolean",
      description: "挂载时聚焦输入。",
      defaultValue: "false",
    },
    {
      name: "maxLength",
      type: "number",
      description: "限制搜索文字长度。",
      defaultValue: "—",
    },
    {
      name: "className / style / render / ref",
      type: "Base UI Input 属性",
      description: "作用于原生 input，保留原生输入事件。",
      defaultValue: "—",
    },
  ],
  "combobox-trigger": [
    {
      name: "aria-label",
      type: "string",
      description: "展开按钮的可访问名称。",
      defaultValue: "显示选项",
    },
    {
      name: "children",
      type: "ReactNode",
      description: "替换默认向下图标。",
      defaultValue: "ChevronDown",
    },
    {
      name: "disabled",
      type: "boolean",
      description: "禁止该按钮交互。",
      defaultValue: "继承根状态",
    },
  ],
  "combobox-clear": [
    {
      name: "aria-label",
      type: "string",
      description: "清空按钮的可访问名称。",
      defaultValue: "清空选择",
    },
    {
      name: "children",
      type: "ReactNode",
      description: "替换清空图标。",
      defaultValue: "X",
    },
    {
      name: "keepMounted",
      type: "boolean",
      description: "没有可清空内容时仍保持挂载。",
      defaultValue: "false",
    },
  ],
  "combobox-content": [
    {
      name: "material",
      type: "MaterialInput",
      description: "独立浮层表面，关闭容器跟随光。",
      defaultValue: "Panel / 中性弹层填充",
    },
    {
      name: "side",
      type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end"',
      description: "弹出方向，空间不足自动避让。",
      defaultValue: '"bottom"',
    },
    {
      name: "align",
      type: '"start" | "center" | "end"',
      description: "沿锚点对齐。",
      defaultValue: '"start"',
    },
    {
      name: "sideOffset",
      type: "number",
      description: "与锚点距离，px。",
      defaultValue: "6",
    },
    {
      name: "alignOffset",
      type: "number",
      description: "沿对齐轴偏移，px。",
      defaultValue: "0",
    },
    {
      name: "anchor",
      type: 'Positioner.Props["anchor"]',
      description: "替换定位锚点。",
      defaultValue: "Control 或 Input",
    },
    {
      name: "portalContainer",
      type: "HTMLElement | ShadowRoot | ref",
      description: "覆盖挂载容器。",
      defaultValue: "最近主题 portal",
    },
    {
      name: "children",
      type: "ReactNode",
      description: "组合 Empty、Status、List。",
      defaultValue: "—",
    },
  ],
  "combobox-list": [
    {
      name: "children",
      type: "ReactNode | (item, index) => ReactNode",
      description: "函数读取过滤后的选项或分组。",
      defaultValue: "—",
    },
    {
      name: "className / style",
      type: "Base UI List 属性",
      description: "控制列表布局与滚动区域。",
      defaultValue: "—",
    },
  ],
  "combobox-item": [
    {
      name: "value",
      type: "Value",
      description: "该项对应的值。",
      defaultValue: "必填",
    },
    {
      name: "children",
      type: "ReactNode",
      description: "选项内容，可组合图标、标题、说明。",
      defaultValue: "—",
    },
    {
      name: "disabled",
      type: "boolean",
      description: "跳过键盘导航并禁止选择。",
      defaultValue: "false",
    },
  ],
  "combobox-group": [
    {
      name: "items",
      type: "readonly Item[]",
      description: "提供本组过滤后的集合，供 Collection 渲染。",
      defaultValue: "—",
    },
    {
      name: "children",
      type: "ReactNode",
      description: "组合 GroupLabel 与 Collection。",
      defaultValue: "—",
    },
  ],
  "combobox-group-label": [
    {
      name: "children",
      type: "ReactNode",
      description: "分组的可访问名称与标题。",
      defaultValue: "—",
    },
  ],
  "combobox-empty": [
    {
      name: "children",
      type: "ReactNode",
      description: "列表为空时显示，依赖根组件 items；保持部件挂载。",
      defaultValue: "没有匹配的选项",
    },
  ],
  "combobox-status": [
    {
      name: "children",
      type: "ReactNode",
      description: "读屏会宣布变化，适合加载状态。",
      defaultValue: "—",
    },
  ],
  "combobox-chips": [
    {
      name: "children",
      type: "ReactNode",
      description: "按选择顺序组合 Chip 和 Input，支持键盘导航。",
      defaultValue: "—",
    },
  ],
  "combobox-chip": [
    {
      name: "children",
      type: "ReactNode",
      description: "当前值的显示内容。",
      defaultValue: "—",
    },
    {
      name: "removeLabel",
      type: "string",
      description: "内置移除按钮的可访问名称；推荐包含选项名。",
      defaultValue: "移除此项",
    },
  ],
  "combobox-value": [
    {
      name: "children",
      type: "ReactNode | (selectedValue) => ReactNode",
      description: "格式化所选值，多选时返回数组；不得修改传入值。",
      defaultValue: "—",
    },
    {
      name: "placeholder",
      type: "ReactNode",
      description: "没有选择值时的显示内容；不替代 Input.placeholder。",
      defaultValue: "—",
    },
  ],
  "combobox-collection": [
    {
      name: "children",
      type: "(item, index) => ReactNode",
      description: "在 Group 内渲染该组过滤后的选项。",
      defaultValue: "必填",
    },
  ],

  dropzone: [
    {
      name: "accept",
      type: "string",
      defaultValue: "—",
      description:
        "原生 accept 语法：MIME 类型、image/* 或 .pdf 等扩展名，逗号分隔；选择和拖入共用校验。",
    },
    {
      name: "multiple",
      type: "boolean",
      defaultValue: "false",
      description: "允许本次接收多个文件。",
    },
    {
      name: "maxSize",
      type: "number",
      defaultValue: "—",
      description: "每个文件的最大字节数；等于限制可接受。",
    },
    {
      name: "maxFiles",
      type: "number",
      defaultValue: "—",
      description:
        "multiple 开启时，每次最多接受的文件数，按输入顺序保留符合条件的文件；不限制应用已有列表。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁止点击、键盘选择与拖入。",
    },
    {
      name: "onFilesSelect",
      type: "(files: File[]) => void",
      defaultValue: "—",
      description: "返回本次接受的真实 File；不包含已有文件。取消或全部拒绝时不调用。",
    },
    {
      name: "onReject",
      type: "(rejections: DropzoneRejection[]) => void",
      defaultValue: "—",
      description:
        "有拒绝时返回 file、code、message；code 为 file-invalid-type、file-too-large 或 too-many-files。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "中性 Glass",
      description: "替换选择按钮的共享表面材质。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "选择提示",
      description: "自定义图标与说明；不可嵌套交互元素。",
    },
    {
      name: "id",
      type: "string",
      defaultValue: "—",
      description: "选择按钮的原生 id。",
    },
    {
      name: "aria-label",
      type: "string",
      defaultValue: "—",
      description: "覆盖选择按钮的可访问名称，默认使用可见文字。",
    },
    {
      name: "aria-describedby",
      type: "string",
      defaultValue: "—",
      description: "关联额外说明；与内部错误列表自动合并。",
    },
    {
      name: "className / style",
      type: "string / CSSProperties",
      defaultValue: "—",
      description: "作用于选择按钮；外层布局容器保持全宽。",
    },
    {
      name: "ref",
      type: "Ref<HTMLButtonElement>",
      defaultValue: "—",
      description: "指向可聚焦的原生选择按钮。",
    },
  ],
  "dropzone-title": [
    {
      name: "children",
      type: "ReactNode",
      description: "显示说明文字。",
      defaultValue: "—",
    },
    {
      name: "className / style",
      type: "string / CSSProperties",
      description: "原生 span 的样式。",
      defaultValue: "—",
    },
    {
      name: "ref",
      type: "Ref<HTMLSpanElement>",
      description: "指向真实文字元素。",
      defaultValue: "—",
    },
  ],
  "dropzone-description": [
    {
      name: "children",
      type: "ReactNode",
      description: "显示说明文字。",
      defaultValue: "—",
    },
    {
      name: "className / style",
      type: "string / CSSProperties",
      description: "原生 span 的样式。",
      defaultValue: "—",
    },
    {
      name: "ref",
      type: "Ref<HTMLSpanElement>",
      description: "指向真实文字元素。",
      defaultValue: "—",
    },
  ],
  "code-block": [
    {
      name: "code",
      type: "string",
      defaultValue: "必填",
      description: "原始代码；持续更新时立即呈现，复制保留完整内容。",
    },
    {
      name: "language",
      type: "string",
      defaultValue: "text",
      description: "Shiki Web 支持的语言或别名，按需加载；未知语言显示纯文本。",
    },
    {
      name: "filename",
      type: "string",
      defaultValue: "—",
      description: "标题栏文件名，不改变高亮语言。",
    },
    {
      name: "maxHeight",
      type: "number | string",
      defaultValue: "320",
      description:
        "折叠时最大高度；数字为 px，字符串可用 CSS 长度。超出后裁切并渐隐，展开后随页面阅读。设置有效 maxLines 时忽略此值。",
    },
    {
      name: "maxLines",
      type: "number",
      defaultValue: "—",
      description:
        "正整数。设置后按代码行数限制最大高度，超出时原生纵向滚动，不显示展开按钮；优先于 maxHeight。短内容自然撑高。无效值按未设置处理。",
    },
    {
      name: "showHeader",
      type: "boolean",
      defaultValue: "true",
      description:
        "显示语言、文件名和分割线。false 时移除标题栏，复制按钮悬浮在右上角，仅 hover 或焦点在组件内时显示；无 hover 的触屏保留可见入口。",
    },
    {
      name: "copyable",
      type: "boolean",
      defaultValue: "true",
      description: "显示复制按钮，复制点击时的完整代码；失败显示手动复制提示。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "中性 Panel",
      description: "替换根表面材质；默认 control 表面、sm 阴影，关闭跟随光。",
    },
    {
      name: "className / style / ref",
      type: "原生 div 属性",
      defaultValue: "—",
      description: "作用于根容器，支持原生事件及可访问属性。",
    },
  ],
  status: [
    {
      name: "state",
      type: '"waiting" | "running" | "completed" | "failed" | "cancelled"',
      defaultValue: "必填",
      description: "调用方提供的真实状态；决定默认文字及图标，不执行任务或推断结果。",
    },
    {
      name: "variant",
      type: '"glass" | "flat" | "clear"',
      defaultValue: '"glass"',
      description: "标签表面外观；复用 Badge 的共享材质，不提供按压反馈。",
    },
    {
      name: "size",
      type: '"sm" | "default" | "lg"',
      defaultValue: '"default"',
      description: "同步调整标签高度、文字与图标大小。",
    },
    {
      name: "color",
      type: '"default" | "primary" | "success" | "warning" | "danger" | CSS 颜色',
      defaultValue: '"default"',
      description: "显式颜色调整标签表面和默认指示图标；Default 保持中性表面，图标按状态取语义色。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "由 variant 决定",
      description: "替换标签表面的完整材质；显式 tint 优先于 color，foreground 独立。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "默认 Indicator 与 Label",
      description: "替换内部内容；自定义文案时组合 Status.Indicator 与 Status.Label。",
    },
    {
      name: "role",
      type: "AriaRole",
      defaultValue: '"status"',
      description: "默认作为状态信息呈现；可按宿主上下文调整。",
    },
    {
      name: "aria-live",
      type: '"off" | "polite" | "assertive"',
      defaultValue: '"polite"',
      description: "状态变化的播报优先级；静态列表可使用 off，默认 aria-atomic=true 读取完整标签。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "span",
      description:
        "替换实际根元素；保留 ref、原生属性、className 和 style。状态标签本身不承担操作。",
    },
  ],
  "status-indicator": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "按 state 显示图标或 Spinner",
      description: "替换指示图标；整个部件 aria-hidden=true，语义由可见 Label 提供。",
    },
    {
      name: "color",
      type: "BadgeColor",
      defaultValue: "继承根颜色或状态语义色",
      description: "只覆盖图标颜色；运行默认 primary、完成 success、失败 danger，其余继承前景色。",
    },
    {
      name: "className / style / ref",
      type: "原生 span 属性",
      defaultValue: "—",
      description: "调整指示器元素，尺寸默认随根 size。",
    },
  ],
  "status-label": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "按 state 提供中文文字",
      description: "替换默认文案，适用于业务名称或其他语言；保留能独立理解的状态文字。",
    },
    {
      name: "className / style / ref",
      type: "原生 span 属性",
      defaultValue: "—",
      description: "传递至标签文字元素。",
    },
  ],

  markdown: [
    {
      name: "children",
      type: "string",
      defaultValue: "必填",
      description: "完整 Markdown 文本；增量更新时传入累计内容。",
    },
    {
      name: "streaming",
      type: "boolean",
      defaultValue: "false",
      description: "接收期间补全未闭合语法以保持可读；完成后设为 false。",
    },
    {
      name: "components",
      type: "MarkdownComponents",
      defaultValue: "—",
      description: "按 HTML 标签覆盖渲染；inlineCode 对应行内代码，pre 对应整块代码。",
    },
    {
      name: "codeBlockProps",
      type: 'Pick<CodeBlockProps, "maxHeight" | "maxLines" | "copyable" | "showHeader" | "material">',
      defaultValue: "showHeader: false；其余沿用 CodeBlock",
      description: "统一配置内置代码块的高度、复制入口和材质。",
    },
    {
      name: "onLinkClick",
      type: "(href: string, event: MouseEvent<HTMLAnchorElement>) => void",
      defaultValue: "—",
      description: "接收链接点击；调用 preventDefault 阻止默认导航。",
    },
    {
      name: "className / style / ref",
      type: "原生 div 属性",
      defaultValue: "—",
      description: "控制正文容器布局，保留原生事件与可访问属性。",
    },
  ],

  accordion: [
    {
      name: "variant",
      type: '"default" | "plain"',
      defaultValue: '"default"',
      description: "Default 为整组提供中性 Panel 表面；Plain 仅保留布局和分隔。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "中性 Panel；Plain 无材质",
      description: "替换整组材质，显式指定时也覆盖 Plain。",
    },
    {
      name: "value",
      type: "Value[]",
      defaultValue: "—",
      description: "受控展开项；单项模式也使用数组。",
    },
    {
      name: "defaultValue",
      type: "Value[]",
      defaultValue: "[]",
      description: "非受控初始展开项。",
    },
    {
      name: "onValueChange",
      type: "(value: Value[], details: AccordionRootChangeEventDetails) => void",
      defaultValue: "—",
      description: "展开项变化时调用。",
    },
    {
      name: "multiple",
      type: "boolean",
      defaultValue: "false",
      description: "允许同时展开多项。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁止整组交互，不改变已有展开状态。",
    },
    {
      name: "keepMounted",
      type: "boolean",
      defaultValue: "false",
      description: "折叠时保留所有 Panel 的 DOM，可被单个 Panel 覆盖。",
    },
    {
      name: "hiddenUntilFound",
      type: "boolean",
      defaultValue: "false",
      description: "允许浏览器页内查找发现并展开内容，优先于 keepMounted。",
    },
  ],
  "accordion-item": [
    {
      name: "value",
      type: "unknown",
      defaultValue: "自动生成",
      description: "项目唯一值；受控和初始展开时显式指定。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁止该项交互，整组禁用时仍保持禁用。",
    },
    {
      name: "onOpenChange",
      type: "(open: boolean, details: AccordionItemChangeEventDetails) => void",
      defaultValue: "—",
      description: "该项展开或收起时调用。",
    },
  ],
  "accordion-header": [
    {
      name: "render",
      type: "ReactElement | ((props, state) => ReactElement)",
      defaultValue: "<h3>",
      description: "调整标题元素和层级，内部放置 Trigger。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "标题中的触发器。",
    },
  ],
  "accordion-trigger": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "标题文字或自定义内容，末尾自动显示展开箭头。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用触发器；同时遵循 Item 和根的禁用状态。",
    },
    {
      name: "nativeButton",
      type: "boolean",
      defaultValue: "true",
      description: "通过 render 改为非原生按钮时设为 false。",
    },
    {
      name: "render",
      type: "ReactElement | ((props, state) => ReactElement)",
      defaultValue: "<button>",
      description: "替换真实触发元素，保留内核交互与状态。",
    },
  ],
  "accordion-panel": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "折叠内容，内置正文间距与开合动画。",
    },
    {
      name: "keepMounted",
      type: "boolean",
      defaultValue: "继承 Accordion，默认 false",
      description: "收起后保留 DOM 与内部状态。",
    },
    {
      name: "hiddenUntilFound",
      type: "boolean",
      defaultValue: "继承 Accordion，默认 false",
      description: "支持浏览器页内查找展开，优先于 keepMounted。",
    },
  ],

  alert: [
    {
      name: "color",
      type: "MaterialColor",
      defaultValue: '"default"',
      description: "语义色或 CSS 颜色；图标与表面共同表达状态。",
    },
    {
      name: "variant",
      type: '"panel" | "soft" | "glass" | "solid"',
      defaultValue: '"panel"',
      description: "Panel 中性面板（默认）；Soft 柔和实色；Glass 轻透玻璃；Solid 强调实色。",
    },
    {
      name: "size",
      type: '"sm" | "default" | "lg"',
      defaultValue: '"default"',
      description: "调整内边距和图标密度，正文保持相同阅读字号；内容自然决定高度。",
    },
    {
      name: "banner",
      type: "boolean",
      defaultValue: "false",
      description: "通栏提示，去掉圆角与阴影。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "由 variant 选择",
      description: "替换材质，显式 tint 优先。",
    },
    {
      name: "open",
      type: "boolean",
      defaultValue: "—",
      description: "受控显示状态。",
    },
    {
      name: "defaultOpen",
      type: "boolean",
      defaultValue: "true",
      description: "非受控初始显示状态。",
    },
    {
      name: "onOpenChange",
      type: "(open: boolean, details: Collapsible.Root.ChangeEventDetails) => void",
      defaultValue: "—",
      description: "显示状态变化，可调用 details.cancel() 阻止关闭。",
    },
    {
      name: "role",
      type: "React.AriaRole",
      defaultValue: '"note"',
      description: "普通说明用 note；即时错误用 alert；温和更新用 status。",
    },
    {
      name: "id",
      type: "string",
      defaultValue: "—",
      description: "用于字段 aria-describedby 关联。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "提示内容与操作。",
    },
    {
      name: "className / style",
      type: "string / CSSProperties",
      defaultValue: "—",
      description: "调整部件布局与样式。",
    },
    {
      name: "ref",
      type: "React.Ref<HTMLElement>",
      defaultValue: "—",
      description: "访问真实部件元素。",
    },
  ],
  "alert-icon": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "按 color 选择图标",
      description: "替换图标；null 不显示图形。",
    },
    {
      name: "aria-hidden",
      type: "Booleanish",
      defaultValue: "true",
      description: "默认作为装饰图标。",
    },
    {
      name: "className / style",
      type: "string / CSSProperties",
      defaultValue: "—",
      description: "调整部件布局与样式。",
    },
    {
      name: "ref",
      type: "React.Ref<HTMLElement>",
      defaultValue: "—",
      description: "访问真实部件元素。",
    },
  ],
  "alert-content": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "标题、说明和下方操作容器。",
    },
    {
      name: "className / style",
      type: "string / CSSProperties",
      defaultValue: "—",
      description: "调整部件布局与样式。",
    },
    {
      name: "ref",
      type: "React.Ref<HTMLElement>",
      defaultValue: "—",
      description: "访问真实部件元素。",
    },
  ],
  "alert-title": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "提示标题。",
    },
    {
      name: "className / style",
      type: "string / CSSProperties",
      defaultValue: "—",
      description: "调整部件布局与样式。",
    },
    {
      name: "ref",
      type: "React.Ref<HTMLElement>",
      defaultValue: "—",
      description: "访问真实部件元素。",
    },
  ],
  "alert-description": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "正文，支持列表或链接。",
    },
    {
      name: "className / style",
      type: "string / CSSProperties",
      defaultValue: "—",
      description: "调整部件布局与样式。",
    },
    {
      name: "ref",
      type: "React.Ref<HTMLElement>",
      defaultValue: "—",
      description: "访问真实部件元素。",
    },
  ],
  "alert-actions": [
    {
      name: "placement",
      type: '"below" | "end"',
      defaultValue: '"below"',
      description: "Below 放在正文下方；End 放在根下的右上操作区，窄容器移到正文下方并对齐文字列。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "操作按钮。",
    },
    {
      name: "className / style",
      type: "string / CSSProperties",
      defaultValue: "—",
      description: "调整部件布局与样式。",
    },
    {
      name: "ref",
      type: "React.Ref<HTMLElement>",
      defaultValue: "—",
      description: "访问真实部件元素。",
    },
  ],
  "alert-close": [
    {
      name: "aria-label",
      type: "string",
      defaultValue: "必填",
      description: "说明关闭对象。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "关闭图标",
      description: "自定义关闭内容。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用关闭。",
    },
    {
      name: "onClick",
      type: "MouseEventHandler",
      defaultValue: "—",
      description: "关闭操作的点击回调。",
    },
    {
      name: "render / nativeButton",
      type: "ReactElement | render function / boolean",
      defaultValue: "<button> / true",
      description: "替换真实元素时保留内核行为。",
    },
  ],
  "toast-provider": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "应用内容；Provider 自动挂载唯一屏幕通知出口。",
    },
    {
      name: "timeout",
      type: "number",
      defaultValue: "5000",
      description: "默认自动关闭毫秒数；0 持续显示，loading 不自动关闭。",
    },
    {
      name: "limit",
      type: "number",
      defaultValue: "3",
      description: "整个队列的可见上限，超出时隐藏旧通知。",
    },
    {
      name: "placement",
      type: "ToastPlacement",
      defaultValue: '"bottom-end"',
      description: "六向默认位置；单条 data.placement 可覆盖。",
    },
    {
      name: "toastManager",
      type: "ToastManager<ToastData>",
      defaultValue: "—",
      description: "用于组件外调用，由 createToastManager 创建。",
    },
    {
      name: "renderToast",
      type: "(toast: ToastObject) => ReactNode",
      defaultValue: "内置图标/正文/操作/关闭",
      description: "定制每条通知内部结构；外层 Toast 与几何仍由 Provider 管理。",
    },
    {
      name: "color",
      type: "MaterialColor",
      defaultValue: "随 type；普通通知为 default",
      description: "覆盖状态对应的语义色，也接受 CSS 颜色。",
    },
    {
      name: "variant",
      type: '"panel" | "soft" | "glass" | "solid"',
      defaultValue: '"panel"',
      description: "Panel 中性面板（默认）；Soft 鲜明淡色表面；Glass 轻透；Solid 强调色。",
    },
    {
      name: "size",
      type: '"sm" | "default" | "lg"',
      defaultValue: '"default"',
      description: "调整紧凑、常规与宽松留白，保持正文阅读字号和图标比例；关闭按钮不额外撑高。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "按 variant 与 color 选择",
      description: "替换表面材质，实例 tint/foreground 优先。",
    },
  ],
  toast: [
    {
      name: "toast",
      type: "ToastObject",
      defaultValue: "必填",
      description: "由管理器持有的通知对象。",
    },
    {
      name: "swipeDirection",
      type: "方向 | 方向[]",
      defaultValue: '["down", "right"]',
      description: "允许滑动关闭的方向。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "点式内部结构。",
    },
    {
      name: "color",
      type: "MaterialColor",
      defaultValue: "随 type；普通通知为 default",
      description: "覆盖状态对应的语义色，也接受 CSS 颜色。",
    },
    {
      name: "variant",
      type: '"panel" | "soft" | "glass" | "solid"',
      defaultValue: '"panel"',
      description: "Panel 中性面板（默认）；Soft 鲜明淡色表面；Glass 轻透；Solid 强调色。",
    },
    {
      name: "size",
      type: '"sm" | "default" | "lg"',
      defaultValue: '"default"',
      description: "调整紧凑、常规与宽松留白，保持正文阅读字号和图标比例；关闭按钮不额外撑高。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "按 variant 与 color 选择",
      description: "替换表面材质，实例 tint/foreground 优先。",
    },
  ],
  "toast-indicator": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "按 type 显示状态图标",
      description: "可自定义图标，loading 显示旋转指示。",
    },
    {
      name: "className / style",
      type: "string / CSSProperties",
      defaultValue: "—",
      description: "调整图标布局和样式。",
    },
  ],
  "toast-content": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "标题、描述和操作的内容区域。",
    },
  ],
  "toast-title": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "通知标题，与无障碍标签关联。",
    },
  ],
  "toast-description": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "补充信息，与无障碍描述关联。",
    },
  ],
  "toast-action": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "可见操作名称；默认内容中位于文字列之后，与关闭按钮对齐。",
    },
    {
      name: "onClick",
      type: "MouseEventHandler",
      defaultValue: "—",
      description: "执行动作；需要关闭时调用 manager.close(id)。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用动作。",
    },
    {
      name: "render / nativeButton",
      type: "ReactElement | render function / boolean",
      defaultValue: "<button> / true",
      description: "替换真实按钮时保留内核行为。",
    },
  ],
  "toast-close": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "关闭图标",
      description: "替换关闭内容。",
    },
    {
      name: "aria-label",
      type: "string",
      defaultValue: '"关闭通知"',
      description: "无障碍名称。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用关闭。",
    },
  ],
  "toast-manager": [
    {
      name: "toasts",
      type: "ToastObject[]",
      defaultValue: "[]",
      description: "唯一队列中的通知，包括退出中的条目。",
    },
    {
      name: "add",
      type: "(options) => string",
      defaultValue: "—",
      description:
        "添加并返回 ID；同 ID 更新现有项。支持 title/description/type/id/timeout/priority/actionProps/data/onClose/onRemove。type 可用 default/info/success/warning/error/loading。",
    },
    {
      name: "update",
      type: "(id, options | updater) => void",
      defaultValue: "—",
      description: "更新指定通知，updater 接收旧对象；内容高度改变会重新排布。",
    },
    {
      name: "close",
      type: "(id?: string) => void",
      defaultValue: "—",
      description: "关闭指定项，省略 ID 关闭全部。",
    },
    {
      name: "promise",
      type: "(promise, { loading, success, error }) => Promise",
      defaultValue: "—",
      description: "同一条通知随实际异步任务更新，返回任务结果；业务负责处理失败。",
    },
  ],
  "toast-data": [
    {
      name: "color",
      type: "MaterialColor",
      defaultValue: "由 type 决定",
      description: "覆盖单条状态色。",
    },
    {
      name: "variant",
      type: '"panel" | "soft" | "glass" | "solid"',
      defaultValue: "继承 Provider",
      description: "覆盖单条表面。",
    },
    {
      name: "size",
      type: '"sm" | "default" | "lg"',
      defaultValue: "继承 Provider",
      description: "覆盖单条留白密度，不改变正文阅读字号与内容结构。",
    },
    {
      name: "placement",
      type: '"top-start" | "top" | "top-end" | "bottom-start" | "bottom" | "bottom-end"',
      defaultValue: "继承 Provider",
      description: "六个屏幕位置；同位置按实际高度排布。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "继承 Provider",
      description: "单条材质覆盖。",
    },
    {
      name: "icon",
      type: "ReactNode",
      defaultValue: "按 type 选择",
      description: "替换默认图标；null 隐藏图标。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "内置内容",
      description: "自定义点式内部结构，保留外层排布、计时与关闭。",
    },
  ],
  "toast-create-manager": [
    {
      name: "createToastManager<Data>()",
      type: "() => ToastManager<Data>",
      defaultValue: "—",
      description:
        "创建 Base UI 管理器，传入唯一 Provider 的 toastManager；提供 add/update/close/promise。",
    },
  ],
  textarea: [
    {
      name: "variant",
      type: '"glass" | "flat"',
      defaultValue: '"glass"',
      description: "表面样式；Glass 使用玻璃材质，Flat 使用淡填充且无外部阴影。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "随 variant 使用共享控件材质",
      description: "替换默认材质配方，接受预设名或参数对象；实例 tint 等参数优先。",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: "—",
      description: "内容为空时显示的输入提示；不能替代 Field.Label 或 aria-label。",
    },
    {
      name: "value",
      type: "string | number | readonly string[]",
      defaultValue: "—",
      description: "受控内容，通常使用 string；通过 onValueChange 或 onChange 更新传入值。",
    },
    {
      name: "defaultValue",
      type: "string | number | readonly string[]",
      defaultValue: "—",
      description: "非受控输入的初始内容；后续修改此属性不会替代用户输入。",
    },
    {
      name: "onValueChange",
      type: "(value: string, eventDetails: FieldPrimitive.Control.ChangeEventDetails) => void",
      defaultValue: "—",
      description: "值变化时接收文本和 Base UI 事件详情，可直接连接 React 的字符串状态更新函数。",
    },
    {
      name: "onChange",
      type: "React.ChangeEventHandler<HTMLTextAreaElement>",
      defaultValue: "—",
      description:
        "原生变化事件；通过 event.currentTarget.value 读取文本。与 onValueChange 任选适合的接入方式。",
    },
    {
      name: "rows",
      type: "number",
      defaultValue: "3",
      description: "初始可见行数；自动高度时作为最小行数。",
    },
    {
      name: "autoSize",
      type: "boolean",
      defaultValue: "true",
      description:
        "随内容和可用宽度增高或收缩；默认上限 20rem，可通过 style.maxHeight 调整，超出后内部滚动。false 时允许手动调整高度。",
    },
    {
      name: "maxLength",
      type: "number",
      defaultValue: "—",
      description:
        "原生硬限制，会阻止继续输入；超长仍保留内容并报错时不要传此属性，使用 Field.validate。计数遵循原生 UTF-16 代码单元。",
    },
    {
      name: "minLength",
      type: "number",
      defaultValue: "—",
      description: "原生最小长度校验；需要禁止空值时同时设置 required。",
    },
    {
      name: "required",
      type: "boolean",
      defaultValue: "false",
      description: "标记必填字段；配合 Form 和 Field.Error 显示内联错误。",
    },
    {
      name: "name",
      type: "string",
      defaultValue: "继承所属 Field 的字段名",
      description: "表单提交的字段名；在 Field name 下通常不必重复设置。",
    },
    {
      name: "id",
      type: "string",
      defaultValue: "由 Field.Control 生成或继承",
      description: "原生 textarea 的标识；可与外部 Label 的 htmlFor 关联。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false（也可继承 Field）",
      description: "禁用输入；不能交互，原生表单提交不包含禁用字段。",
    },
    {
      name: "readOnly",
      type: "boolean",
      defaultValue: "false",
      description: "禁止编辑但保留选择与复制，字段仍可参与原生表单提交。",
    },
    {
      name: "focusEffect",
      type: "boolean",
      defaultValue: "true",
      description: "启用共享材质焦点反馈；false 时保留基础键盘焦点轮廓。",
    },
    {
      name: "ref",
      type: "React.Ref<HTMLTextAreaElement>",
      defaultValue: "—",
      description: "指向原生 textarea，用于聚焦和读取选区。",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "—",
      description: "作用于原生 textarea，用于输入内容区的排版与布局；外层玻璃表面由组件管理。",
    },
    {
      name: "style",
      type: "React.CSSProperties",
      defaultValue: "—",
      description:
        "作用于原生 textarea；可用 maxHeight 调整自动高度上限，autoSize 开启时高度由内容测量决定。",
    },
  ],
  skeleton: [
    {
      name: "animate",
      type: "boolean",
      defaultValue: "true",
      description: "启用轻微 pulse；系统开启减少动态效果时自动停用。",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "—",
      description: "控制宽高、圆角与布局；默认高 1rem、宽 100%、圆角 md。",
    },
    {
      name: "style",
      type: "React.CSSProperties",
      defaultValue: "—",
      description: "原生行内样式，可控制占位尺寸。",
    },
    {
      name: "...props",
      type: 'React.ComponentProps<"div">',
      defaultValue: "—",
      description:
        "透传原生 div 属性和 ref；aria-hidden 固定为 true，加载区域的 aria-busy 由调用方设置。",
    },
  ],
  spinner: [
    {
      name: "speed",
      type: "number",
      defaultValue: "1",
      description:
        "动画速度倍数，0.5 为半速、2 为两倍速；非正数或非有限数回退为 1。减少动态效果设置仍优先。",
    },
    {
      name: "size",
      type: '"sm" | "default" | "lg"',
      defaultValue: '"default"',
      description: "指示器尺寸，分别为 16、20、32px。",
    },
    {
      name: "color",
      type: "MaterialColor",
      defaultValue: '"default"',
      description:
        "默认继承文字颜色；支持 primary、success、warning、danger 或任意 CSS 颜色与变量。",
    },
    {
      name: "label",
      type: "string | null",
      defaultValue: '"加载中"',
      description: "独立指示器的可访问名称；已有加载文案时设为 null，隐藏图标语义以避免重复播报。",
    },
    {
      name: "...props",
      type: 'Omit<React.ComponentProps<"span">, "children" | "color">',
      defaultValue: "—",
      description: "支持原生 span 属性和 ref；不接受 children，可通过 className/style 调整布局。",
    },
  ],

  button: [
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "按 variant + color 使用对应预设",
      description: "替换默认材质，可与 color 组合；对象中的 tint、foreground 等显式参数优先。",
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
        "支持 default、primary、danger 语义色或任意 CSS 颜色，包括 hex、oklch()、var()。默认控件配方同时处理表面与文字；显式 material 保留自身文字色，tint 优先于 color。",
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
      name: "variant",
      type: '"glass" | "flat"',
      defaultValue: '"glass"',
      description: "Glass 使用共享玻璃表面；Flat 为淡填充，无边缘反光、模糊和外部阴影。",
    },
    {
      name: "size",
      type: '"sm" | "default" | "lg"',
      defaultValue: '"default"',
      description: "控制输入框高度、内边距和文字尺寸。",
    },
    {
      name: "type",
      type: "React.HTMLInputTypeAttribute",
      defaultValue: '"text"',
      description:
        "原生输入类型，例如 text、email、password、number、search、tel、url；类型对应的行为由浏览器提供。",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: "—",
      description: "空值时显示输入提示，不能替代 Field.Label 或 aria-label。",
    },
    {
      name: "value",
      type: "string | number | readonly string[]",
      defaultValue: "—",
      description:
        "受控内容；配合 onValueChange 或 onChange 更新。number 类型也会通过值回调返回字符串。",
    },
    {
      name: "defaultValue",
      type: "string | number | readonly string[]",
      defaultValue: "—",
      description: "非受控输入的初始值，不用于持续同步外部状态。",
    },
    {
      name: "onValueChange",
      type: "(value: string, eventDetails: Input.ChangeEventDetails) => void",
      defaultValue: "—",
      description: "直接接收输入字符串；数字输入为空时仍返回空字符串，不自动转换为 0。",
    },
    {
      name: "onChange",
      type: "React.ChangeEventHandler<HTMLInputElement>",
      defaultValue: "—",
      description:
        "原生变化事件，从 event.currentTarget.value 读取文本；数字可读取 valueAsNumber，空值或无效值为 NaN。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false（也可继承 Field）",
      description: "禁用交互，字段不参与原生表单提交。",
    },
    {
      name: "readOnly",
      type: "boolean",
      defaultValue: "false",
      description: "阻止编辑，保留聚焦、选择、复制和原生表单提交。",
    },
    {
      name: "required",
      type: "boolean",
      defaultValue: "false",
      description: "要求填写后提交；配合 Form 和 Field.Error 展示内联错误。",
    },
    {
      name: "name",
      type: "string",
      defaultValue: "继承所属 Field 的字段名",
      description: "提交字段名；使用 Field name 时通常不必重复填写。",
    },
    {
      name: "id",
      type: "string",
      defaultValue: "由 Primitive 生成或继承",
      description: "原生输入标识；可用于 Label 的 htmlFor 关联。",
    },
    {
      name: "autoComplete",
      type: "string",
      defaultValue: "—",
      description: "浏览器自动填充提示，例如 email、username、current-password、new-password。",
    },
    {
      name: "inputMode",
      type: 'React.HTMLAttributes<HTMLInputElement>["inputMode"]',
      defaultValue: "—",
      description: "提示输入键盘，例如 numeric、decimal；不会改变值类型，也不会自动校验内容。",
    },
    {
      name: "min",
      type: "string | number",
      defaultValue: "—",
      description: "number、日期等适用类型的最小值；用于范围校验，不保证阻止键入越界值。",
    },
    {
      name: "max",
      type: "string | number",
      defaultValue: "—",
      description: "number、日期等适用类型的最大值；配合 Field.Error 显示越界错误。",
    },
    {
      name: "step",
      type: "string | number",
      defaultValue: "浏览器按 type 决定；number 默认 1",
      description: "允许的步长，例如 1、0.01 或 any；小数显示不自动补零。",
    },
    {
      name: "minLength",
      type: "number",
      defaultValue: "—",
      description: "适用文本类型的最小长度约束；非空要求另外设置 required。",
    },
    {
      name: "maxLength",
      type: "number",
      defaultValue: "—",
      description:
        "原生文本长度硬限制，会阻止继续输入；需要超长保留内容并报错时改用 Field.validate。不适用于 number。",
    },
    {
      name: "pattern",
      type: "string",
      defaultValue: "—",
      description: "适用文本类型的原生格式约束，不包含正则分隔符；不适用于 number。",
    },
    {
      name: "htmlSize",
      type: "number",
      defaultValue: "—",
      description:
        "传给原生 input 的数字 size；组件视觉尺寸仍由 size 控制，宽度通常用布局 className 调整。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "按 variant 选择",
      description: "覆盖默认表面配方，接受材质预设名或参数对象。",
    },
    {
      name: "focusEffect",
      type: "boolean",
      defaultValue: "true",
      description: "启用材质边缘与柔光焦点反馈；false 保留基础焦点轮廓，禁用时关闭。",
    },
    {
      name: "aria-invalid",
      type: 'boolean | "grammar" | "spelling"',
      defaultValue: "—",
      description: "标记外部校验错误；在 Field/Form 内也会根据校验状态自动反馈。",
    },
    {
      name: "ref",
      type: "React.Ref<HTMLElement>",
      defaultValue: "—",
      description: "指向实际行为元素；默认是原生 input，可用于聚焦。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "原生 input",
      description: "替换实际输入元素，保留 Primitive 的事件、ref 与可访问属性。",
    },
    {
      name: "className",
      type: "string | ((state: Input.State) => string | undefined)",
      defaultValue: "—",
      description: "合并到外层表面和输入样式；控制布局、间距与排版，不用于单独覆盖内部材质。",
    },
    {
      name: "style",
      type: "React.CSSProperties | ((state: Input.State) => React.CSSProperties | undefined)",
      defaultValue: "—",
      description: "合并到外层表面的行内样式；事件与表单属性仍归内层输入。",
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
      name: "variant",
      type: '"solid" | "glass" | "flat"',
      defaultValue: '"solid"',
      description: "选择选中与未选中状态的表面预设。",
    },
    {
      name: "color",
      type: "MaterialColor（语义色或 CSS 颜色）",
      defaultValue: '"primary"',
      description: "只染色选中或部分选中状态。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "按 variant 使用对应表面",
      description: "显式材质覆盖选中和未选中状态的默认表面。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "默认勾选图标",
      description: "替换勾选图标；标签文字通过 Field.Label 提供。",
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
      description: "显示部分选中状态；Checkbox.Group 的 parent 项由组状态自动管理。",
    },
    {
      name: "parent",
      type: "boolean",
      defaultValue: "false",
      description: "将 Checkbox 标记为 Checkbox.Group 的全选父项；Base UI 管理全选与部分选中。",
    },
    {
      name: "disabled / readOnly",
      type: "boolean",
      defaultValue: "false",
      description: "禁用操作或禁止修改。",
    },
    {
      name: "name / value / uncheckedValue / form",
      type: "string",
      defaultValue: "—",
      description:
        "设置表单字段名、选中值、未选中值和所属表单；省略 uncheckedValue 时未选中不提交。",
    },
    {
      name: "required",
      type: "boolean",
      defaultValue: "false",
      description: "使用原生表单必填规则。",
    },
    {
      name: "aria-invalid",
      type: 'boolean | "grammar" | "spelling"',
      defaultValue: "—",
      description: "标记无效状态，使用淡红染色与错误边缘，未选中时也生效。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "—",
      description: "沿用 Base UI 方式替换根元素。",
    },
    {
      name: "ref",
      type: "React.Ref<HTMLElement>",
      defaultValue: "—",
      description: "引用复选框根元素。",
    },
  ],
  "checkbox-group": [
    {
      name: "value / defaultValue",
      type: "string[]",
      defaultValue: "[]",
      description: "分别受控或初始化组内选中项。",
    },
    {
      name: "onValueChange",
      type: "(value: string[], eventDetails) => void",
      defaultValue: "—",
      description: "组内选中值变化时调用。",
    },
    {
      name: "allValues",
      type: "string[]",
      defaultValue: "—",
      description: "列出组内所有子项的值，用于 parent Checkbox 的全选和部分选中状态。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用组内交互。",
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
      name: "variant",
      type: '"default" | "soft" | "plain"',
      defaultValue: '"default"',
      description:
        "default 使用 Panel 与中等阴影；soft 使用 Balanced 与小阴影；plain 无材质和阴影。",
    },
    {
      name: "size",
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
  ],
  "card-action": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "放在 Card.Header 内，作为右侧动作区域。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"div">',
      defaultValue: "—",
      description: "作用于右侧操作容器。",
    },
  ],
  empty: [
    {
      name: "size",
      type: '"default" | "sm"',
      defaultValue: '"default"',
      description: "调整空状态的间距与内边距，不改变表面材质。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "undefined（无表面）",
      description: "显式传入时为整个 Empty 区域添加材质；默认不绘制表面，适合嵌入卡片或其他容器。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"div">',
      defaultValue: "—",
      description: "设置根容器的原生属性。",
    },
  ],
  "empty-media": [
    {
      name: "variant",
      type: '"default" | "icon"',
      defaultValue: '"default"',
      description: "icon 提供图标布局，并默认使用 Glass 材质和 sm 阴影；媒体表面不跟随光。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: 'variant="icon" 时为 Glass；否则无表面',
      description: "设置 Empty.Media 自身的材质，不影响 Empty 根区域。",
    },
    {
      name: "color",
      type: "MaterialColor",
      defaultValue: '"default"',
      description:
        "设置媒体材质的颜色，支持 default、primary、success、warning、danger 或 CSS 颜色。",
    },
  ],
  badge: [
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "跟随 variant",
      description: "完整覆盖 variant 的默认表面；可传入预设名或 { preset, ...参数 } 局部调整。",
    },
    {
      name: "variant",
      type: '"solid" | "glass" | "flat" | "clear"',
      defaultValue: '"glass"',
      description: "选择标签表面样式。",
    },
    {
      name: "color",
      type: '"default" | "primary" | "success" | "warning" | "danger" | CSSProperties["color"]',
      defaultValue: '"default"',
      description: "选择语义颜色或任意 CSS 颜色。",
    },
    {
      name: "size",
      type: '"sm" | "default" | "lg"',
      defaultValue: '"default"',
      description: "设置标签尺寸；Badge.Remove 继承该尺寸。",
    },
    {
      name: "dot",
      type: "boolean",
      defaultValue: "false",
      description: "在文字前显示状态圆点，不替代文字内容。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "标签文字或内容；不能只靠颜色表达状态。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "span",
      description:
        "可替换底层元素，沿用 Base UI useRender；包含 Badge.Remove 时不要渲染为按钮或链接。",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "—",
      description: "用于布局与间距。",
    },
  ],
  "badge-remove": [
    {
      name: "aria-label",
      type: "string",
      defaultValue: "必填",
      description: "说明移除的对象或操作。",
    },
    {
      name: "onClick",
      type: "MouseEventHandler<HTMLButtonElement>",
      defaultValue: "—",
      description: "处理移除操作，通常更新父级列表状态。",
    },
  ],
  avatar: [
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "Glass 配方（Balanced 材质）",
      description: "完整覆盖默认玻璃材质；可传入预设名或 { preset, ...参数 } 局部调整。",
    },
    {
      name: "size",
      type: '"sm" | "default" | "lg" | "xl"',
      defaultValue: '"default"',
      description: "头像尺寸：sm 24px、default 32px、lg 40px、xl 56px。",
    },
    {
      name: "shape",
      type: '"circle" | "rounded"',
      defaultValue: '"circle"',
      description: "选择圆形或圆角方形。",
    },
    {
      name: "color",
      type: '"default" | "primary" | "success" | "warning" | "danger" | CSSProperties["color"]',
      defaultValue: '"default"',
      description: "选择语义颜色或任意 CSS 颜色。",
    },
  ],
  "avatar-artwork": [
    {
      name: "color",
      type: 'CSSProperties["color"]',
      defaultValue: "继承 Avatar.color；default 或独立使用时为主题主色",
      description: "统一染色内部曲面、磨砂层与反光；支持 CSS 变量。",
    },
    {
      name: "paused",
      type: "boolean",
      defaultValue: "false",
      description: "暂停内部曲面动画。系统减少动态效果设置优先。",
    },
  ],
  "avatar-group": [
    {
      name: "size / shape",
      type: "Avatar.size / Avatar.shape",
      defaultValue: "继承 Avatar 默认值",
      description: "设置组内默认值；单个 Avatar 可分别覆盖。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "组合头像和计数部件。",
    },
  ],
  "avatar-group-count": [
    {
      name: "size / shape / color / material",
      type: "Avatar 对应属性类型",
      defaultValue: "继承组内 size / shape，其余使用 Avatar 默认值",
      description: "分组计数复用 Avatar 的表面属性，单个属性可覆盖。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "由调用方提供显示内容，例如 +3；不自动计算隐藏成员数量。",
    },
    {
      name: "render / onClick",
      type: 'AvatarProps["render"] / AvatarProps["onClick"]',
      defaultValue: "span / —",
      description: "可渲染为按钮，通过 onClick 展开或收起成员。",
    },
  ],
  "avatar-image": [
    {
      name: "src",
      type: "string",
      defaultValue: "—",
      description: "头像图片地址。",
    },
    {
      name: "alt",
      type: "string",
      defaultValue: "—",
      description: "为图片提供替代文字。",
    },
    {
      name: "onLoadingStatusChange",
      type: "(status) => void",
      defaultValue: "—",
      description: "状态为 idle、loading、loaded 或 error。",
    },
  ],
  "avatar-fallback": [
    {
      name: "delay",
      type: "number",
      defaultValue: "0",
      description: "延迟显示回退内容，单位毫秒。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "图片不可用时显示姓名缩写等内容。",
    },
  ],
  "avatar-badge": [
    {
      name: "status",
      type: '"online" | "offline" | "busy" | "away"',
      defaultValue: '"online"',
      description: "选择状态指示器样式。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: "根据 status 生成",
      description: "自定义状态指示器的可访问名称。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "添加图标等状态内容。",
    },
  ],
  progress: [
    {
      name: "value",
      type: "number | null",
      defaultValue: "必填",
      description:
        "Progress 与 Progress.Circular 的当前值；null 表示不确定进度，范围由 min / max 定义。",
    },
    {
      name: "speed",
      type: "number",
      defaultValue: "1",
      description:
        "不确定进度的播放倍率，两种形状共用；默认周期 3 秒。须大于 0，无效值回退为 1；减少动态效果时不播放。",
    },
    {
      name: "size",
      type: '"sm" | "default" | "lg"',
      defaultValue: '"default"',
      description:
        "Progress 的轨道高度为 4、6、10px；Progress.Circular 的直径为 40、64、96px，默认线宽为 4、5、7px。",
    },
    {
      name: "color",
      type: "MaterialColor（语义色或 CSS 颜色）",
      defaultValue: '"primary"',
      description: "设置横向 Indicator 或圆形进度弧的颜色；轨道颜色可单独设置。",
    },
    {
      name: "min / max",
      type: "number",
      defaultValue: "0 / 100",
      description: "定义 value 的范围；Indicator 使用 Base UI 归一化后的比例。",
    },
    {
      name: "format / locale",
      type: "Intl.NumberFormatOptions / Intl.LocalesArgument",
      defaultValue: "Base UI 默认格式 / 运行环境 locale",
      description: "设置 Progress.Value 和 Progress.Circular 内置数值的格式与地区。",
    },
    {
      name: "getAriaValueText",
      type: "(formattedValue: string, value: number | null) => string",
      defaultValue: "—",
      description: "返回与当前数值含义一致的可访问文本。",
    },
    {
      name: "aria-label",
      type: "string",
      defaultValue: "没有可见 Progress.Label 时提供",
      description: "为没有可见标签的进度提供可访问名称。",
    },
    {
      name: "className",
      type: 'string | ((state: { status: "indeterminate" | "progressing" | "complete" }) => string | undefined)',
      defaultValue: "—",
      description:
        "支持基于 Base UI state 的函数形式，用于布局；外观通过 size、color 和 material 设置。",
    },
    {
      name: "style",
      type: 'CSSProperties | ((state: { status: "indeterminate" | "progressing" | "complete" }) => CSSProperties | undefined)',
      defaultValue: "—",
      description: "支持基于 Base UI state 的函数形式。",
    },
  ],
  "progress-circular": [
    {
      name: "thickness",
      type: "number",
      defaultValue: "随 size 为 4 / 5 / 7px",
      description: "单独设置圆弧和轨道的线宽。",
    },
    {
      name: "showValue",
      type: "boolean",
      defaultValue: "false",
      description: "在圆心显示格式化数值；children 存在时由 children 替代。",
    },
    {
      name: "children",
      type: "ReactNode | ((formattedValue: string | null, value: number | null) => ReactNode)",
      defaultValue: "—",
      description: "替换圆心数值；回调签名与 Progress.Value.children 相同。",
    },
    {
      name: "material / trackMaterial / trackColor",
      type: "MaterialInput / MaterialInput / MaterialColor",
      defaultValue: '按 color 使用实色材质 / "clear" / "default"',
      description: "分别设置进度弧材质、轨道材质和轨道颜色。",
    },
    {
      name: "value",
      type: "number | null",
      defaultValue: "必填",
      description:
        "Progress 与 Progress.Circular 的当前值；null 表示不确定进度，范围由 min / max 定义。",
    },
    {
      name: "speed",
      type: "number",
      defaultValue: "1",
      description:
        "不确定进度的播放倍率，两种形状共用；默认周期 3 秒。须大于 0，无效值回退为 1；减少动态效果时不播放。",
    },
    {
      name: "size",
      type: '"sm" | "default" | "lg"',
      defaultValue: '"default"',
      description:
        "Progress 的轨道高度为 4、6、10px；Progress.Circular 的直径为 40、64、96px，默认线宽为 4、5、7px。",
    },
    {
      name: "color",
      type: "MaterialColor（语义色或 CSS 颜色）",
      defaultValue: '"primary"',
      description: "设置横向 Indicator 或圆形进度弧的颜色；轨道颜色可单独设置。",
    },
    {
      name: "min / max",
      type: "number",
      defaultValue: "0 / 100",
      description: "定义 value 的范围；Indicator 使用 Base UI 归一化后的比例。",
    },
    {
      name: "format / locale",
      type: "Intl.NumberFormatOptions / Intl.LocalesArgument",
      defaultValue: "Base UI 默认格式 / 运行环境 locale",
      description: "设置 Progress.Value 和 Progress.Circular 内置数值的格式与地区。",
    },
    {
      name: "getAriaValueText",
      type: "(formattedValue: string, value: number | null) => string",
      defaultValue: "—",
      description: "返回与当前数值含义一致的可访问文本。",
    },
    {
      name: "aria-label",
      type: "string",
      defaultValue: "没有可见 Progress.Label 时提供",
      description: "为没有可见标签的进度提供可访问名称。",
    },
    {
      name: "className",
      type: 'string | ((state: { status: "indeterminate" | "progressing" | "complete" }) => string | undefined)',
      defaultValue: "—",
      description:
        "支持基于 Base UI state 的函数形式，用于布局；外观通过 size、color 和 material 设置。",
    },
    {
      name: "style",
      type: 'CSSProperties | ((state: { status: "indeterminate" | "progressing" | "complete" }) => CSSProperties | undefined)',
      defaultValue: "—",
      description: "支持基于 Base UI state 的函数形式。",
    },
  ],
  "progress-track": [
    {
      name: "material / color",
      type: "MaterialInput / MaterialColor",
      defaultValue: '"clear" / "default"',
      description: "分别设置轨道材质和颜色。",
    },
  ],
  "progress-indicator": [
    {
      name: "material / color",
      type: "MaterialInput / MaterialColor",
      defaultValue: "按 Progress.color 使用实色材质",
      description: "分别设置进度段材质和颜色；color 未设置时继承 Progress.color。",
    },
  ],
  "progress-label": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "描述进度对应的任务。",
    },
  ],
  "progress-value": [
    {
      name: "children",
      type: "null | (formattedValue: string | null, value: number | null) => ReactNode",
      defaultValue: "格式化百分比",
      description: "自定义显示文字；回调接收格式化文字和原始值，null 时默认不显示数值。",
    },
  ],
  dialog: [
    {
      name: "open / defaultOpen",
      type: "boolean",
      defaultValue: "false",
      description: "分别控制当前打开状态或设置初始打开状态。",
    },
    {
      name: "onOpenChange",
      type: "(open: boolean, eventDetails) => void",
      defaultValue: "—",
      description: "状态变化时调用；eventDetails 提供触发原因与取消本次变化的入口。",
    },
    {
      name: "modal",
      type: 'boolean | "trap-focus"',
      defaultValue: "true",
      description:
        'true 为模态弹窗；false 为无遮罩的非模态弹层，允许与页面交互；"trap-focus" 也不显示遮罩，允许外部指针交互，但会限制焦点在弹层内。',
    },
    {
      name: "disablePointerDismissal",
      type: "boolean",
      defaultValue: "false",
      description: "阻止外部点击关闭；非模态时也阻止焦点移出关闭。Escape 和关闭按钮仍可关闭。",
    },
  ],
  "dialog-content": [
    {
      name: "size",
      type: '"sm" | "default" | "lg"',
      defaultValue: '"default"',
      description: "设置弹窗最大宽度，并为视口边缘保留空间。",
    },
    {
      name: "scrollBehavior",
      type: '"inside" | "outside"',
      defaultValue: '"inside"',
      description:
        "inside 让 Dialog.Body 滚动并保持 Header、Footer 可见；outside 让整个弹窗随弹层视口滚动。",
    },
    {
      name: "color",
      type: "MaterialColor",
      defaultValue: '"default"',
      description: "按共享材质规则染色；未传 material 时，color 为 default 使用中性 Panel 表面。",
    },
    {
      name: "portalContainer",
      type: "HTMLElement | RefObject | null",
      defaultValue: "最近的主题容器；无 Provider 时为 body",
      description: "自动继承最近的 LumenProvider；显式传入时覆盖挂载位置。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "Panel + 默认填充",
      description: "替换默认 Panel 表面；可以传材质名称或包含局部参数的对象。",
    },
    {
      name: "showCloseButton",
      type: "boolean",
      defaultValue: "true",
      description: "是否显示右上角关闭按钮；不影响 Escape 或点击遮罩的关闭行为。",
    },
    {
      name: "initialFocus / finalFocus",
      type: "boolean | RefObject<HTMLElement | null> | callback",
      defaultValue: "Base UI 自动选择",
      description:
        "分别指定打开后的初始焦点和关闭后的返回焦点；回调接收交互类型，可返回目标元素。传入 Popup ref 可让长内容从标题开始显示。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "div",
      description: "替换 Popup 根元素；例如将内容渲染为 form 并处理原生提交。",
    },
  ],
  "dialog-footer": [
    {
      name: "showCloseButton",
      type: "boolean",
      defaultValue: "false",
      description: "在底部增加关闭按钮。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "放置底部操作。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"div">',
      defaultValue: "—",
      description: "沿用对应原生元素属性。",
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
  form: [
    {
      name: "onFormSubmit",
      type: "(values, eventDetails) => void",
      defaultValue: "—",
      description: "校验通过后接收以 Field.name 为键的字段值；自动阻止页面跳转。",
    },
    {
      name: "validationMode",
      type: '"onSubmit" | "onBlur" | "onChange"',
      defaultValue: '"onSubmit"',
      description: "校验触发时机；提交出现错误后会随修改重新校验。",
    },
    {
      name: "errors",
      type: "Record<string, string | string[]>",
      defaultValue: "—",
      description: "外部错误，键名对应 Field.name。",
    },
    {
      name: "onSubmit",
      type: "FormEventHandler<HTMLFormElement>",
      defaultValue: "—",
      description: "校验通过后的原生提交事件；自行阻止默认跳转，可读取 FormData。",
    },
    {
      name: "onReset",
      type: "FormEventHandler<HTMLFormElement>",
      defaultValue: "—",
      description: "处理表单重置；可同步清除应用自己的提交结果。",
    },
    {
      name: "actionsRef",
      type: "RefObject<{ validate(name?: string): void } | null>",
      defaultValue: "—",
      description: "通过 validate() 校验全部字段，或 validate(name) 校验指定字段。",
    },
    {
      name: "className / style",
      type: "值或 (state) => 值",
      defaultValue: "—",
      description: "调整表单布局与样式。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "—",
      description: "替换底层元素；需保留原生 form 的提交语义。",
    },
  ],
  field: [
    {
      name: "name",
      type: "string",
      defaultValue: "—",
      description: "提交时的字段名，优先于内部控件的 name。",
    },
    {
      name: "orientation",
      type: '"vertical" | "horizontal" | "responsive"',
      defaultValue: '"vertical"',
      description: "标签与内容的排列方式；响应式布局根据 Field.Group 宽度切换。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用字段内控件，标签同步显示禁用状态。",
    },
    {
      name: "invalid",
      type: "boolean",
      defaultValue: "—",
      description: "由外部表单状态控制字段是否无效，控件同步进入错误态。",
    },
    {
      name: "validate",
      type: "(value, formValues) => string | string[] | null | void",
      defaultValue: "—",
      description:
        "返回同步校验错误；无错误返回 null。异步校验不会阻止提交，应将请求结果通过 Form.errors 接入。",
    },
    {
      name: "validationMode",
      type: '"onSubmit" | "onBlur" | "onChange"',
      defaultValue: "继承 Form",
      description: "覆盖此字段的校验时机。",
    },
    {
      name: "validationDebounceTime",
      type: "number",
      defaultValue: "0",
      description: "onChange 自定义校验的防抖时间，单位毫秒。",
    },
    {
      name: "dirty / touched",
      type: "boolean",
      defaultValue: "—",
      description: "允许外部表单库控制修改和访问状态。",
    },
    {
      name: "actionsRef",
      type: "RefObject<{ validate(): void } | null>",
      defaultValue: "—",
      description: "通过 validate() 主动校验此字段。",
    },
    {
      name: "className / style",
      type: "值或 (state) => 值",
      defaultValue: "—",
      description: "可读取 valid、disabled、focused、dirty 等字段状态。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "—",
      description: "替换字段的布局元素，保留字段上下文。",
    },
  ],
  "field-label": [
    {
      name: "htmlFor",
      type: "string",
      defaultValue: "自动关联",
      description: "通常省略；可显式关联控件 id。",
    },
    {
      name: "nativeLabel",
      type: "boolean",
      defaultValue: "true",
      description: "使用 render 换成非 label 元素时设为 false。",
    },
  ],
  "field-description": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "辅助说明，自动加入控件的 aria-describedby。",
    },
  ],
  "field-error": [
    {
      name: "match",
      type: "boolean | keyof ValidityState",
      defaultValue: "字段无效时显示",
      description: "按 valueMissing 等错误类型显示；true 可用于外部控制。",
    },
    {
      name: "errors",
      type: "Array<{ message?: string } | undefined>",
      defaultValue: "—",
      description: "显示外部错误列表并去重；控件状态通过 Field.invalid 控制。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "自动校验消息",
      description: "替换显示的错误内容；显式 null 不显示文字。",
    },
  ],
  "field-set": [
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用整组字段。",
    },
  ],
  "field-legend": [
    {
      name: "variant",
      type: '"legend" | "label"',
      defaultValue: '"legend"',
      description: "字段集标题的文字层级。",
    },
  ],
  "field-control": [
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "input",
      description: "用原生或自定义控件接入 Field；Input、Select、Checkbox 已接入，无需再包裹。",
    },
    {
      name: "value / defaultValue",
      type: 'ComponentProps<"input">["value"]',
      defaultValue: "—",
      description: "沿用控件的受控值和初始值。",
    },
    {
      name: "onValueChange",
      type: "(value: string, eventDetails) => void",
      defaultValue: "—",
      description: "输入值变化时调用，用于同步受控值。",
    },
  ],
  "field-validity": [
    {
      name: "children",
      type: "(validityData) => ReactNode",
      defaultValue: "—",
      description: "读取字段的 value、initialValue、state、error 和 errors。",
    },
  ],
  label: [
    {
      name: "htmlFor",
      type: "string",
      defaultValue: "—",
      description: "对应控件 id，点击标签聚焦或切换控件。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "可见的控件名称。",
    },
    {
      name: "className / style",
      type: "string / CSSProperties",
      defaultValue: "—",
      description: "调整文字与布局。",
    },
    {
      name: "ref",
      type: "Ref<HTMLLabelElement>",
      defaultValue: "—",
      description: "访问原生标签元素。",
    },
  ],
  separator: [
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      defaultValue: '"horizontal"',
      description: "分隔方向；垂直时由外层提供高度。",
    },
    {
      name: "variant",
      type: '"line" | "fade"',
      defaultValue: '"line"',
      description: "连续细线，或向两端渐隐。",
    },
    {
      name: "decorative",
      type: "boolean",
      defaultValue: "true",
      description: "仅视觉装饰；false 提供 separator 语义及方向。",
    },
    {
      name: "className / style",
      type: "值或 (state) => 值",
      defaultValue: "—",
      description: "调整尺寸、间距与样式，回调可读取 orientation。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "div",
      description: "沿用 Base UI 的元素替换能力。",
    },
    {
      name: "ref",
      type: "Ref<HTMLDivElement>",
      defaultValue: "—",
      description: "访问实际分隔元素。",
    },
  ],
  tabs: [
    {
      name: "value / defaultValue",
      type: "TabValue",
      defaultValue: "0（Base UI 默认）",
      description: "受控值或初始选中值，建议显式设置。",
    },
    {
      name: "onValueChange",
      type: "(value, eventDetails) => void",
      defaultValue: "—",
      description: "提供新值、原因及切换方向。",
    },
    {
      name: "orientation",
      type: '"horizontal" | "vertical"',
      defaultValue: '"horizontal"',
      description: "标签页排列方向。",
    },
  ],
  "tabs-list": [
    {
      name: "variant",
      type: '"default" | "flat" | "line"',
      defaultValue: '"default"',
      description: "整套样式预设，包含轨道、指示器形态、静止与交互表面。",
    },
    {
      name: "overflow",
      type: '"scroll" | "visible"',
      defaultValue: '"scroll"',
      description: "内容溢出时滚动并显示方向按钮；visible 关闭滚动与裁切。",
    },
    {
      name: "sizing",
      type: '"content" | "equal"',
      defaultValue: '"content"',
      description: "按内容排列，或让横向标签等宽；纵向保持正常行高。",
    },
    {
      name: "radius",
      type: '"none" | "sm" | "md" | "lg" | "full"',
      defaultValue: "full；Indicator 跟随 List",
      description:
        "选中块默认胶囊圆角，纵向轨道圆角不超过单行高度的一半加内边距；sm/md/lg 跟随主题。",
    },
    {
      name: "trackVariant",
      type: '"solid" | "glass" | "flat" | "clear" | "none"',
      defaultValue: "继承 variant",
      description: "只替换轨道表面，none 关闭轨道；显式 material 优先。",
    },
    {
      name: "trackColor",
      type: "TabsColor",
      defaultValue: "跟随 color",
      description: "只覆盖轨道颜色。",
    },
    {
      name: "color",
      type: '"default" | "primary" | "success" | "warning" | "danger" | CSS 颜色',
      defaultValue: '"default"',
      description: "轨道、选中块与按压态的共同染色；对应材质的显式 tint 优先。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "Clear 玻璃",
      description: "设置标签列表表面材质。",
    },
    {
      name: "activateOnFocus",
      type: "boolean",
      defaultValue: "false",
      description: "方向键移动焦点时立即切换；关闭时用 Enter / Space 确认。",
    },
    {
      name: "loopFocus",
      type: "boolean",
      defaultValue: "true",
      description: "方向键到达首尾后循环移动焦点。",
    },
  ],
  "tabs-indicator": [
    {
      name: "radius",
      type: '"none" | "sm" | "md" | "lg" | "full"',
      defaultValue: "full；Indicator 跟随 List",
      description:
        "选中块默认胶囊圆角，纵向轨道圆角不超过单行高度的一半加内边距；sm/md/lg 跟随主题。",
    },
    {
      name: "variant / motionVariant",
      type: '"solid" | "glass" | "flat" | "clear"',
      defaultValue: "继承整套预设",
      description: "分别调整静止与交互表面；对应显式材质优先。",
    },
    {
      name: "material / motionMaterial",
      type: "MaterialInput",
      defaultValue: "继承整套预设",
      description: "分别设置静止、按住与拖动时的材质。",
    },
    {
      name: "color / motionColor",
      type: "TabsColor",
      defaultValue: "color 跟随 List；motionColor 跟随自身 color",
      description: "选中块与交互态颜色；材质显式 tint 优先。",
    },
    {
      name: "shape",
      type: '"pill" | "line"',
      defaultValue: "继承整套预设",
      description: "只覆盖指示器形态，不影响轨道。",
    },
    {
      name: "allowOverflow",
      type: "boolean",
      defaultValue: "false",
      description: "胶囊按住时每侧扩展 6px；Line 只沿排列方向扩展，保持线宽。",
    },
    {
      name: "render",
      type: "ReactElement | ((props, state) => ReactElement)",
      defaultValue: "span",
      description: "替换根元素，保留传入的 props、ref 和 children。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "静止与交互材质层",
      description: "替换内部视觉，仍保留外层定位、尺寸与拖动形变。",
    },
  ],
  "tabs-trigger": [
    {
      name: "value",
      type: "TabValue",
      defaultValue: "必填",
      description: "标签的唯一值，用于选择与 onValueChange。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "不可用的标签。",
    },
  ],
  pagination: [
    {
      name: "pageCount",
      type: "number",
      defaultValue: "必填",
      description: "总页数，页码从 1 开始；为 0 时不显示页码且禁用前后按钮。",
    },
    {
      name: "page / defaultPage",
      type: "number",
      defaultValue: "— / 1",
      description: "受控页码或非受控初始页码。",
    },
    {
      name: "onPageChange",
      type: "(page: number) => void",
      defaultValue: "—",
      description: "选择新页码时触发；数据切片或请求由业务管理。",
    },
    {
      name: "size",
      type: '"sm" | "default" | "lg"',
      defaultValue: '"default"',
      description: "统一调整页码与方向按钮尺寸。",
    },
    {
      name: "color",
      type: '"default" | "primary" | "success" | "warning" | "danger" | CSS 颜色',
      defaultValue: '"default"',
      description: "当前页的材质染色，复用共享控件色阶；轨道保持中性。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "中性 Clear",
      description: "替换轨道材质；当前页继续使用共享 Glass 控件表面。",
    },
    {
      name: "siblingCount",
      type: "number",
      defaultValue: "1",
      description: "当前页两侧连续展示的页码数量。",
    },
    {
      name: "boundaryCount",
      type: "number",
      defaultValue: "1",
      description: "首尾保留的页码数量，其余区间使用省略号。",
    },
    {
      name: "showControls",
      type: "boolean",
      defaultValue: "true",
      description: "显示上一页、下一页方向按钮。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用所有翻页操作。",
    },
    {
      name: "className / style / ref",
      type: "原生 nav 属性",
      defaultValue: "—",
      description: "作用于分页根导航表面。",
    },
  ],
  table: [
    {
      name: "loading",
      type: "boolean",
      defaultValue: "false",
      description: "刷新提示和 aria-busy；保留现有行，不清空数据或改变表格高度。",
    },
    {
      name: "loadingLabel",
      type: "string",
      defaultValue: '"正在更新"',
      description: "刷新提示文字。",
    },
    {
      name: "columns",
      type: "readonly TableColumn[]",
      defaultValue: "—",
      description:
        "可选列布局，依次对应真实列；通过 id、width、minWidth、maxWidth、sticky、resizable 配置列宽与固定。只管理布局，不接收行数据。",
    },
    {
      name: "columnWidths / defaultColumnWidths",
      type: "Record<string, number>",
      defaultValue: "—",
      description: "按列 id 设置受控／非受控初始宽度，数字单位 px。",
    },
    {
      name: "onColumnWidthsChange",
      type: "(widths: Record<string, number>) => void",
      defaultValue: "—",
      description: "拖动或键盘调整列宽时返回完整覆盖记录。",
    },
    {
      name: "TableColumn.width / minWidth / maxWidth",
      type: "number",
      defaultValue: "160 / 80 / 无上限",
      description: "列的初始宽度、最小宽度与最大宽度，单位 px。",
    },
    {
      name: "TableColumn.sticky",
      type: '"start" | "end"',
      defaultValue: "—",
      description: "列固定在起始／末尾侧；同侧偏移按列宽自动累加。固定列应连续排列在对应一侧。",
    },
    {
      name: "TableColumn.resizable",
      type: "boolean",
      defaultValue: "false",
      description: "表头显示拖动手柄；支持方向键，Shift 加快调整，Home/End 到最小／最大值。",
    },
    {
      name: "color",
      type: '"default" | "primary" | "success" | "warning" | "danger" | CSS 颜色',
      defaultValue: '"default"',
      description:
        "通过公共材质机制染色，固定表头与列同步；显式 material.tint 优先，plain 无独立表面时不生效。",
    },
    {
      name: "variant",
      type: '"default" | "plain"',
      defaultValue: '"default"',
      description: "默认带中性材质；plain 用于已有表面的容器中。",
    },
    {
      name: "size",
      type: '"default" | "sm"',
      defaultValue: '"default"',
      description: "控制表头与单元格的内边距。",
    },
    {
      name: "striped",
      type: "boolean",
      defaultValue: "false",
      description: "交替显示正文行底色。",
    },
    {
      name: "stickyHeader",
      type: "boolean",
      defaultValue: "false",
      description: "将表头固定在滚动容器顶部；配合 containerProps 设置高度。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "中性 Panel",
      description: "替换外层容器材质，优先于 variant，不启用跟随光。",
    },
    {
      name: "containerProps",
      type: 'Omit<ComponentProps<"div">, "children">',
      defaultValue: "—",
      description: "设置滚动容器的 className、style、ref、事件和可访问属性。",
    },
    {
      name: "className / style / ref",
      type: "原生 table 属性",
      defaultValue: "—",
      description: "作用于表格本身，可设置最小宽度和列布局。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "组合 Caption、Header、Body 和 Footer。",
    },
  ],
  "table-head": [
    {
      name: "column",
      type: "string",
      defaultValue: "—",
      description: "关联 columns 中的 id，继承固定方向和偏移；表头同时获得列宽调整能力。",
    },
    {
      name: "sortDirection",
      type: '"none" | "ascending" | "descending"',
      defaultValue: "—",
      description: "设置 aria-sort 与排序图标；排序数据由业务管理。",
    },
    {
      name: "onSortChange",
      type: '(direction: "ascending" | "descending") => void',
      defaultValue: "—",
      description: "提供时将表头内容呈现为排序按钮，点击或键盘触发切换方向。",
    },
    {
      name: "sticky",
      type: '"start" | "end"',
      defaultValue: "—",
      description: "固定列到起始侧或末尾侧，同列的表头和单元格都需要设置。",
    },
    {
      name: "stickyOffset",
      type: "number | string",
      defaultValue: "0",
      description: "与固定侧的距离；连续固定多列时设置前面列的累计宽度，数字单位为 px。",
    },
    {
      name: "scope",
      type: '"col" | "row" | "colgroup" | "rowgroup"',
      defaultValue: '"col"',
      description: "表头对应的范围。",
    },
    {
      name: "aria-sort",
      type: '"none" | "ascending" | "descending" | "other"',
      defaultValue: "—",
      description: "向辅助技术说明排序方向，不自动排序数据。",
    },
  ],
  "table-cell": [
    {
      name: "column",
      type: "string",
      defaultValue: "—",
      description: "关联 columns 中的 id，继承固定方向和偏移；表头同时获得列宽调整能力。",
    },
    {
      name: "sticky",
      type: '"start" | "end"',
      defaultValue: "—",
      description: "固定列到起始侧或末尾侧，同列的表头和单元格都需要设置。",
    },
    {
      name: "stickyOffset",
      type: "number | string",
      defaultValue: "0",
      description: "与固定侧的距离；连续固定多列时设置前面列的累计宽度，数字单位为 px。",
    },
    {
      name: "colSpan / rowSpan",
      type: "number",
      defaultValue: "1",
      description: "合并单元格，沿用原生表格行为。",
    },
  ],
  "table-row": [
    {
      name: "selected / disabled",
      type: "boolean",
      defaultValue: "—",
      description:
        "选中／禁选的语义与行状态；不会自动绑定整行点击，选择交互通过 Checkbox 等控件组合。",
    },
    {
      name: "data-state",
      type: '"selected"',
      defaultValue: "—",
      description: "显示选中行底色；勾选与选择状态由使用方管理。",
    },
  ],
  "table-loading": [
    {
      name: "columns / rows",
      type: "number",
      defaultValue: "列数必填 / 4",
      description: "放入 Table.Body，按列数绘制加载占位行。",
    },
    {
      name: "label",
      type: "string",
      defaultValue: '"正在加载"',
      description: "辅助技术读取的加载提示。",
    },
  ],
  "table-state": [
    {
      name: "colSpan",
      type: "number",
      defaultValue: "必填",
      description: "空数据或错误状态占据的列数，children 放置 Empty 或重试操作。",
    },
  ],
  "table-toolbar": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "放置已选数量、批量操作或独立 Pagination；组件作为 Table 的兄弟放在滚动区外。",
    },
  ],
  "use-table-selection": [
    {
      name: "keys / disabledKeys",
      type: "readonly (string | number)[]",
      defaultValue: "keys 必填 / []",
      description: "当前页可选择的键与禁选键，全选仅影响当前 keys，不清除其他页的选择。",
    },
    {
      name: "mode",
      type: '"single" | "multiple"',
      defaultValue: '"multiple"',
      description: "单选或多选。",
    },
    {
      name: "selectedKeys / defaultSelectedKeys",
      type: "readonly (string | number)[]",
      defaultValue: "— / []",
      description: "受控或非受控的选中键。",
    },
    {
      name: "onSelectionChange",
      type: "(keys: Key[]) => void",
      defaultValue: "—",
      description: "选择变更回调。",
    },
  ],
  chart: [
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "—",
      description: "按需为图表添加材质表面；省略时无背景、模糊、边缘反光和阴影。",
    },
    {
      name: "config",
      type: "ChartConfig",
      defaultValue: "必填",
      description:
        "按数据系列 key 配置可选 label、icon，以及 color 或 theme。未指定 color/theme 时按配置顺序分配 --chart-1 至 --chart-5。",
    },
    {
      name: "children",
      type: "ResponsiveContainer children",
      defaultValue: "必填",
      description: "放入 Recharts 的图表根组件。",
    },
    {
      name: "id",
      type: "string",
      defaultValue: "自动生成",
      description: "为图表容器设置稳定标识；不传时使用唯一 id。",
    },
    {
      name: "initialDimension",
      type: "{ width: number; height: number }",
      defaultValue: "{ width: 320, height: 200 }",
      description: "图表测量前的初始尺寸。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"div">',
      defaultValue: "—",
      description: "设置图表容器的尺寸与原生 div 属性。",
    },
  ],
  "chart-tooltip": [
    {
      name: "content",
      type: 'Recharts TooltipProps["content"]',
      defaultValue: "<Chart.TooltipContent />",
      description: "替换默认提示内容；可以传入 Chart.TooltipContent 或自定义内容。",
    },
    {
      name: "animationDuration",
      type: "number",
      defaultValue: "160",
      description: "提示位置过渡的时长，单位为毫秒。",
    },
    {
      name: "其余属性",
      type: "Recharts TooltipProps",
      defaultValue: "按 Recharts 默认值",
      description: "沿用 Recharts Tooltip 的位置、触发和光标等设置。",
    },
  ],
  "chart-tooltip-content": [
    {
      name: "active / payload / label",
      type: "ChartTooltipContentProps",
      defaultValue: "由 Chart.Tooltip 注入",
      description: "当前提示状态、数据项与轴标签，通常不需要手动设置。",
    },
    {
      name: "indicator",
      type: '"dot" | "line" | "dashed"',
      defaultValue: '"dot"',
      description: "提示中数据系列的标记。",
    },
    {
      name: "hideLabel / hideIndicator",
      type: "boolean",
      defaultValue: "false",
      description: "隐藏提示标签或标记。",
    },
    {
      name: "nameKey / labelKey",
      type: "string",
      defaultValue: "按 Recharts payload 推断",
      description: "指定用于查找系列配置或提示标题的 payload 字段。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "Panel（md 阴影）",
      description: "设置提示内容的材质，默认使用中性 Panel。",
    },
    {
      name: "formatter",
      type: 'ChartTooltipContentProps["formatter"]',
      defaultValue: "—",
      description:
        "按 Recharts 约定格式化每行，可返回 ReactNode 或 [ReactNode, string | number]；二元组分别表示格式化后的值与系列名称，不替换整行结构。",
    },
    {
      name: "color",
      type: "string",
      defaultValue: "当前数据系列颜色",
      description: "统一覆盖提示中的系列标记色。",
    },
    {
      name: "labelFormatter",
      type: "(label, payload) => ReactNode",
      defaultValue: "使用 config.label 或 Recharts label",
      description: "格式化提示标题。",
    },
    {
      name: "className / style / ref / id / aria-label",
      type: "ChartTooltipContentProps",
      defaultValue: "—",
      description: "设置提示容器的样式、引用与标识。",
    },
  ],
  "chart-legend": [
    {
      name: "content",
      type: 'Recharts LegendProps["content"]',
      defaultValue: "<Chart.LegendContent />",
      description: "替换默认图例内容；可以传入 Chart.LegendContent 或自定义内容。",
    },
    {
      name: "其余属性",
      type: "Recharts LegendProps",
      defaultValue: "按 Recharts 默认值",
      description: "沿用 Recharts Legend 的布局与对齐设置。",
    },
  ],
  "chart-legend-content": [
    {
      name: "layout / align / verticalAlign",
      type: "ChartLegendContentProps",
      defaultValue: '"horizontal" / "center" / "bottom"',
      description: "控制图例的排列与对齐；放在 Chart.Legend 上时会自动传入。",
    },
    {
      name: "formatter",
      type: 'ChartLegendContentProps["formatter"]',
      defaultValue: "—",
      description: "格式化图例名称，数据项自身的 formatter 优先。",
    },
    {
      name: "hideIcon",
      type: "boolean",
      defaultValue: "false",
      description: "隐藏 config 中的自定义图标，改用系列颜色点。",
    },
    {
      name: "nameKey",
      type: "string",
      defaultValue: "按 dataKey 或数据项名称匹配 config",
      description: "指定用于读取系列名称的 payload 字段。",
    },
    {
      name: "onItemClick",
      type: "(dataKey: string) => void",
      defaultValue: "—",
      description:
        "提供后，图例项渲染为可键盘操作的按钮，并回调对应系列 key；隐藏系列由调用方处理。",
    },
    {
      name: "hiddenKeys",
      type: "readonly string[]",
      defaultValue: "[]",
      description: "标记当前隐藏的数据系列，并更新图例项状态。",
    },
    {
      name: "className / style / ref / id / aria-label",
      type: "ChartLegendContentProps",
      defaultValue: "—",
      description: "设置图例容器的样式、引用与标识。",
    },
  ],
  "card-header": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "放置标题、说明和右侧操作。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"div">',
      defaultValue: "—",
      description: "沿用对应原生元素属性。",
    },
  ],
  "card-footer": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "放置底部操作。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"div">',
      defaultValue: "—",
      description: "沿用对应原生元素属性。",
    },
  ],
  "card-title": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "卡片标题。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"div">',
      defaultValue: "—",
      description: "沿用对应原生元素属性。",
    },
  ],
  "card-description": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "卡片说明。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"div">',
      defaultValue: "—",
      description: "沿用对应原生元素属性。",
    },
  ],
  "card-content": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "卡片正文。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"div">',
      defaultValue: "—",
      description: "沿用对应原生元素属性。",
    },
  ],
  "empty-header": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "组合媒体、标题和说明。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"div">',
      defaultValue: "—",
      description: "沿用对应原生元素属性。",
    },
  ],
  "empty-title": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "空状态标题。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"div">',
      defaultValue: "—",
      description: "沿用对应原生元素属性。",
    },
  ],
  "empty-description": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "空状态说明。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"p">',
      defaultValue: "—",
      description: "沿用对应原生元素属性。",
    },
  ],
  "empty-content": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "放置操作或补充内容。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"div">',
      defaultValue: "—",
      description: "沿用对应原生元素属性。",
    },
  ],
  "field-group": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "组织字段间距。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"div">',
      defaultValue: "—",
      description: "沿用对应原生元素属性。",
    },
  ],
  "field-content": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "组合字段标题、说明和错误。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"div">',
      defaultValue: "—",
      description: "沿用对应原生元素属性。",
    },
  ],
  "field-title": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "不承担 label 关联的字段标题。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"div">',
      defaultValue: "—",
      description: "沿用对应原生元素属性。",
    },
  ],
  "dialog-header": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "组合标题和说明。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"div">',
      defaultValue: "—",
      description: "沿用对应原生元素属性。",
    },
  ],
  "dialog-body": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "对话框正文，承载内部滚动。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"div">',
      defaultValue: "—",
      description: "沿用对应原生元素属性。",
    },
  ],
  "table-header": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "表头行容器。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"thead">',
      defaultValue: "—",
      description: "沿用对应原生元素属性。",
    },
  ],
  "table-body": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "正文行容器。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"tbody">',
      defaultValue: "—",
      description: "沿用对应原生元素属性。",
    },
  ],
  "table-footer": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "汇总行容器。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"tfoot">',
      defaultValue: "—",
      description: "沿用对应原生元素属性。",
    },
  ],
  "table-caption": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "表格标题。",
    },
    {
      name: "className / style / ref",
      type: 'ComponentProps<"caption">',
      defaultValue: "—",
      description: "沿用对应原生元素属性。",
    },
  ],
  "field-separator": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "可选分隔文字。",
    },
  ],
  "dialog-trigger": [
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "button",
      description: "组合触发器，例如 Button。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用打开操作。",
    },
  ],
  "dialog-close": [
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "button",
      description: "组合关闭按钮。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁用关闭操作。",
    },
  ],
  "dialog-portal": [
    {
      name: "container",
      type: "HTMLElement | ShadowRoot | RefObject",
      defaultValue: "主题 portalContainer 或 document.body",
      description: "指定弹层挂载位置。",
    },
    {
      name: "keepMounted",
      type: "boolean",
      defaultValue: "false",
      description: "关闭后保留 Portal 子树。",
    },
  ],
  "dialog-overlay": [
    {
      name: "className / style / ref",
      type: "DialogBackdropProps",
      defaultValue: "—",
      description: "设置遮罩属性，不改变内容材质。",
    },
  ],
  "dialog-title": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "对话框可访问名称。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "h2",
      description: "替换标题元素。",
    },
  ],
  "dialog-description": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "关联对话框的补充说明。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "p",
      description: "替换说明元素。",
    },
  ],
  "table-sort-button": [
    {
      name: "direction",
      type: '"none" | "ascending" | "descending"',
      defaultValue: '"none"',
      description: "当前排序方向。",
    },
    {
      name: "onDirectionChange",
      type: '(direction: "ascending" | "descending") => void',
      defaultValue: "—",
      description: "点击后请求切换排序方向；数据排序由调用方处理。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "排序字段名称。",
    },
  ],
  popup: [
    {
      name: "open / defaultOpen",
      type: "boolean",
      defaultValue: "— / false",
      description: "受控展开状态或初始展开状态。默认非模态，不会锁定页面交互。",
    },
    {
      name: "onOpenChange",
      type: "(open: boolean, eventDetails) => void",
      defaultValue: "—",
      description: "面板请求展开或关闭时调用；受控状态由调用方更新。",
    },
    {
      name: "modal",
      type: 'boolean | "trap-focus"',
      defaultValue: "false",
      description: 'false 保持非模态；true 或 "trap-focus" 按对应模式限制外部交互或焦点。',
    },
    {
      name: "其余 Base UI Root 属性",
      type: "PopupProps<Payload>",
      defaultValue: "沿用 Base UI 默认值",
      description: "继续支持 Base UI Popover.Root 的其他属性。",
    },
    {
      name: "children",
      type: 'PopupProps<Payload>["children"]',
      defaultValue: "—",
      description: "组合 Popup.Trigger 和 Popup.Content；支持普通内容或读取 payload 的渲染函数。",
    },
  ],
  "popup-trigger": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "触发面板的可见内容。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "button",
      description: "替换触发器元素，常用于组合 Button。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁止此触发器打开面板。",
    },
    {
      name: "className / style / ref / 原生属性",
      type: "PopupTriggerProps<Payload>",
      defaultValue: "—",
      description: "沿用 Base UI Trigger 属性并作用于真实触发元素。",
    },
  ],
  "popup-content": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "面板内容；可组合 Popup.Title、Popup.Description 和 Popup.Close。",
    },
    {
      name: "side / align",
      type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end" / "start" | "center" | "end"',
      defaultValue: '"bottom" / "center"',
      description: "设置面板相对触发器的方向和对齐方式；空间不足时自动避让。",
    },
    {
      name: "sideOffset / alignOffset",
      type: 'PopupContentProps["sideOffset"] / PopupContentProps["alignOffset"]',
      defaultValue: "8 / 0",
      description: "可用固定像素值或定位函数调整面板与触发器的距离、以及沿对齐方向的偏移。",
    },
    {
      name: "showArrow",
      type: "boolean",
      defaultValue: "false",
      description: "显示指向触发器的材质箭头。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "中性 Panel",
      description: "替换面板材质，沿用主题的中等阴影。",
    },
    {
      name: "portalContainer",
      type: 'PopupContentProps["portalContainer"]',
      defaultValue: "最近的 LumenProvider portal 容器；否则 body",
      description: "指定浮层的挂载位置。",
    },
    {
      name: "collisionBoundary / collisionPadding",
      type: 'PopupContentProps["collisionBoundary"] / PopupContentProps["collisionPadding"]',
      defaultValue: "clipping ancestors / 8",
      description: "设置碰撞边界及边界内保留的间距。",
    },
    {
      name: "initialFocus / finalFocus",
      type: 'PopupContentProps["initialFocus"] / PopupContentProps["finalFocus"]',
      defaultValue: "—",
      description: "控制面板打开时的初始焦点和关闭后的焦点恢复目标。",
    },
    {
      name: "render / className / style / ref",
      type: "PopupContentProps",
      defaultValue: "div / —",
      description: "替换面板元素或设置状态样式，ref 访问实际 Popup 元素。",
    },
  ],
  "popup-title": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "面板标题；同时为辅助技术提供弹出内容的名称。",
    },
    {
      name: "className / style / ref / 原生属性",
      type: "PopupTitleProps",
      defaultValue: "—",
      description: "沿用 Base UI Title 属性并设置标题样式。",
    },
  ],
  "popup-description": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "为弹出面板提供补充说明。",
    },
    {
      name: "className / style / ref / 原生属性",
      type: "PopupDescriptionProps",
      defaultValue: "—",
      description: "沿用 Base UI Description 属性并设置说明样式。",
    },
  ],
  "popup-close": [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "关闭操作的可见内容。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "button",
      description: "组合关闭操作与 Button；Popup 不会自动添加关闭按钮。",
    },
    {
      name: "className / style / ref / 原生属性",
      type: "PopupCloseProps",
      defaultValue: "—",
      description: "沿用 Base UI Close 属性并作用于关闭控件。",
    },
  ],
  tooltip: [
    {
      name: "children",
      type: "ReactNode | ({ payload }) => ReactNode",
      defaultValue: "—",
      description: "普通内容，或读取当前触发器 payload 的渲染函数；多个触发器可共享同一浮层。",
    },
    {
      name: "open / defaultOpen",
      type: "boolean",
      defaultValue: "— / false",
      description: "受控展开状态或初始展开状态。",
    },
    {
      name: "onOpenChange",
      type: "(open: boolean, eventDetails) => void",
      defaultValue: "—",
      description: "提示请求展开或关闭时调用。",
    },
    {
      name: "onOpenChangeComplete",
      type: "(open: boolean) => void",
      defaultValue: "—",
      description: "进入或退出动画完成后调用。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁止提示展开，不禁用触发器本身。",
    },
    {
      name: "disableHoverablePopup",
      type: "boolean",
      defaultValue: "false",
      description: "设为 true 时，鼠标移向提示面板不再保持展开。",
    },
    {
      name: "trackCursorAxis",
      type: '"none" | "x" | "y" | "both"',
      defaultValue: '"none"',
      description: "选择提示位置跟随鼠标的坐标轴。",
    },
  ],
  "tooltip-trigger": [
    {
      name: "payload",
      type: "Payload",
      defaultValue: "—",
      description: "触发器激活时传给 Tooltip 渲染函数的数据。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "button",
      description: "组合已有控件；不要在默认 button 中再嵌套 Button。",
    },
    {
      name: "delay",
      type: "number",
      defaultValue: "600，或 Provider.delay",
      description: "鼠标悬停后展开的等待时间，单位毫秒；键盘焦点立即显示。",
    },
    {
      name: "closeDelay",
      type: "number",
      defaultValue: "0，或 Provider.closeDelay",
      description: "鼠标离开后的关闭延迟，单位毫秒。",
    },
    {
      name: "closeOnClick",
      type: "boolean",
      defaultValue: "true",
      description: "点击触发器时关闭提示。",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "禁止此触发器展开提示，不设置底层按钮的 disabled。",
    },
    {
      name: "className / style / ref",
      type: "TooltipTriggerProps",
      defaultValue: "—",
      description: "作用于真实触发元素；className 和 style 支持读取 open 状态的函数。",
    },
  ],
  "tooltip-content": [
    {
      name: "showArrow",
      type: "boolean",
      defaultValue: "true",
      description: "显示指向触发器的箭头，方向跟随浮层定位，颜色和透明度继承当前材质。",
    },
    {
      name: "side",
      type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end"',
      defaultValue: '"top"',
      description: "提示方向，空间不足时由定位器自动避让。",
    },
    {
      name: "align",
      type: '"start" | "center" | "end"',
      defaultValue: '"center"',
      description: "提示在所选方向上的对齐方式。",
    },
    {
      name: "sideOffset / alignOffset",
      type: "number | OffsetFunction",
      defaultValue: "8 / 0",
      description:
        "与触发器的间距、沿对齐方向的偏移；数字单位 px，也可根据锚点与浮层尺寸动态计算。",
    },
    {
      name: "collisionPadding",
      type: 'number | Partial<Record<"top" | "right" | "bottom" | "left", number>>',
      defaultValue: "8",
      description: "避让边界保留的间距。",
    },
    {
      name: "collisionBoundary",
      type: 'TooltipContentProps["collisionBoundary"]',
      defaultValue: "clipping-ancestors",
      description: "沿用 Base UI 的碰撞边界配置。",
    },
    {
      name: "material",
      type: "MaterialInput",
      defaultValue: "中性 Panel",
      description: "覆盖提示面板的默认材质；明暗、填充和阴影由共享主题控制。",
    },
    {
      name: "portalContainer",
      type: 'TooltipContentProps["portalContainer"]',
      defaultValue: "最近的 LumenProvider portal 容器",
      description: "指定提示的挂载位置。",
    },
    {
      name: "render",
      type: "ReactElement | render function",
      defaultValue: "div",
      description: "替换提示内容元素，保留传入属性、ref 和 children。",
    },
    {
      name: "className / style / ref",
      type: "TooltipContentProps",
      defaultValue: "—",
      description:
        "作用于提示面板；className 和 style 可读取 Primitive 状态。id 和 role 由 Tooltip 管理，以关联触发器的 aria-describedby。",
    },
  ],
  "tooltip-provider": [
    {
      name: "delay",
      type: "number",
      defaultValue: "600",
      description: "一组提示共享的悬停展开延迟；Trigger 可单独覆盖。",
    },
    {
      name: "closeDelay",
      type: "number",
      defaultValue: "0",
      description: "一组提示共享的关闭延迟。",
    },
    {
      name: "timeout",
      type: "number",
      defaultValue: "400",
      description: "提示关闭后，在这段毫秒时间内移入同组另一触发器可立即展开。",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "—",
      description: "需要共享延迟的 Tooltip；Provider 不增加布局元素。",
    },
  ],
} satisfies Record<string, PropDefinition[]>;
export type ComponentName = keyof typeof componentProps;
