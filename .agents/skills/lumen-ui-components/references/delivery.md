# 安装链路

以下是仓库实际接入点，不是“记得更新 registry”的泛泛检查。以基础组件 `example` 为例；名称只是占位，不创建空组件。

## 包导入

1. 主入口放 `packages/ui/src/components/example.tsx`，内部模块放 `components/example/`。
2. 在 `packages/ui/src/index.ts` 导出 `Example` 和公开类型；多部件只导出点式根，不导出旧平铺值。
3. `packages/ui/vite.config.ts` 会扫描 components 下直系 `.tsx`，生成 `dist/components/example.js`；子目录不会自动变成公开入口。
4. 现有 `packages/ui/package.json` 的 `./components/*` 通配 export 指向 `.js` 与 `.d.ts`，基础组件通常不用逐项新增 exports。
5. UI build 包含 Vite、声明、主题复制和 registry 生成；主题复制依赖 `packages/theme/dist`。不要把旧 dist 恰好存在当成构建顺序正确。

Pro 的 `src/pro/` 与 `@lorelum/lumen-ui/pro/...` 是独立边界，实施时需要明确添加其构建入口和 exports；现有 components 扫描不会自动处理。不要通过复制到 components 假装支持了 Pro 分层。

## shadcn 单组件安装

打开 `scripts/registry/items/components.ts`：

| 改动                                 | 实际要处理的位置                                                              |
| ------------------------------------ | ----------------------------------------------------------------------------- |
| 新增根组件                           | `registryComponents` 添加名称；主 `.tsx` 会被登记                             |
| 拆出 surface/context/hook 等内部文件 | `createComponentRegistry` 的 files 纳入文件；`registrySources` 补开发监听来源 |
| 使用其他 LumenUI 组件                | 让安装结果包含实际依赖，不假定用户已安装；遵循现有 files 组织方式             |
| 新增三方运行依赖                     | 组件包 manifest 与该条目的 dependencies 同步；不能只装在文档站                |
| 新增公共材质 CSS 或 theme 模块       | 对照 sharedFiles/styles 与生成结果，确保安装时包含                            |
| 引入新的相对路径                     | 核对生成时的 import 重写规则；它不是任意路径的自动依赖分析器                  |

例如源码中的 `./example/surface` 与 `../themes`，安装后必须指向 registry 指定的实际目标；如果辅助模块内又引用 `../../themes`，那是另一条需要核对的路径。只看根 JSON 存在，不足以证明能安装。

确认生成 JSON 中所有本地 import 都能落到同次安装的文件或已声明依赖。不要从开发机 `node_modules` 或 workspace alias 偶然解析成功推断用户项目也能运行。

表单控件的 `shared/form-control.ts` 必须随 Input、Select、Combobox、NumberInput 和 Cascader 交付；DatePicker、Calendar、ColorPicker、Command 等组合入口通过组件依赖闭包获得它。改共享布局后核对这些生成项的本地 import 与文件目标，不能只检查直接组件。

使用共享焦点的组件还需包含 `shared/use-control-focus.ts` 与 `react-aria` 直接运行依赖。组合入口按最终文件闭包继承该依赖，不能只给直接使用 Hook 的根组件登记；registrySources 同时监听 Hook。

registry 主产物为 `packages/ui/registry/example.json`；文档站提供 `/r/example.json`。公开命令从现有安装配置读取正式地址，禁止从浏览器 origin 生成 localhost 安装命令。

## 文档站的发现与导出

- `ComponentPreview` 用 `import.meta.glob` 同时获取 `examples/**/*.tsx` 的组件与 raw 源码，无须手写第二份示例注册表。
- `apps/site/markdown/plugin.ts` 展开自闭合的 `ComponentPreview`、`PropsTable` 和 `ComponentInstallation`。沿用这种 MDX 写法，避免新增自定义包装后机器可读内容只剩标签。
- 站点 build 生成 `apps/site/dist/docs/components/example.md`、`llms.txt`、`llms-full.txt` 和 registry 路由资源。源码读取得到的内容必须包含示例完整 import 和组件实现。

## 运行哪些命令

| 变更                    | 合适的检查                                                    |
| ----------------------- | ------------------------------------------------------------- |
| 只改文案与例子          | 站点 typecheck/build，检查该页 Markdown；纯文字小改可减少范围 |
| 新增组件与安装入口      | UI typecheck、相关构建；核对包输出、registry 闭包、文档导出   |
| 改 theme 导出或构建顺序 | 从正确依赖顺序构建，不能仅使用历史 dist                       |
| 改 import 重写/打包策略 | 在隔离消费项目实际安装对应产物；不发布到 npm                  |

```sh
bun run --cwd packages/ui typecheck
bun run --cwd apps/site typecheck
bun run lint
bun run format:check
bun run build
```

这不是每次必跑清单。根 build 已按 theme、ui、playground、site 排序；仅文档改动不必因此重跑组件交互。新增的真实问题需要检查，已经通过且没有新改动的检查不重复做。

## 拆文件组件的登记示范

在 `registryComponents` 原对象内增加一项即可，不替换原对象：

```ts
example: "LumenUI Example",
```

假设组件真正新增了 `example/surface.tsx`，在 `registrySources` 原数组加入：

```ts
new URL("example/surface.tsx", componentRoot),
```

并在 `createComponentRegistry` 返回对象的 files 数组中追加对应分支，保持其他组件的分支不变：

```ts
...(name === "example" ? ["example/surface.tsx"] : []).map(
  (path): RegistryFile => ({
    path: `components/ui/${path}`,
    type: "registry:ui",
    target: `@ui/${path}`,
    content: readFileSync(new URL(path, componentRoot), "utf8").replaceAll(
      'from "../../themes"',
      'from "@/lib/lumen"',
    ),
  }),
),
```

这段只重写示例里实际出现的 theme 导入，不是通用路径转换。辅助文件有其他本地依赖时还要纳入文件并核对目标路径。只新增单文件组件时，不创建这个分支；不为套用示范强行拆文件。不得给不存在的文件登记占位。
