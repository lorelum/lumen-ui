# 参与 LumenUI

## 在本地运行

需要 Node.js 22.12+，以及 [根目录 `package.json`](package.json) 中 `packageManager` 指定的 Bun 版本。文档、Agent 工作台和 Dashboard 不需要 API key 或业务服务。

```sh
bun install --frozen-lockfile
bun run dev
```

打开 [本地文档站](http://127.0.0.1:5179/)。两个示例也可分别从 `/examples/agent/` 和 `/examples/dashboard/` 打开。只开发示例时可运行 `bun run dev:example`。

## 提交问题或改动

- [提 Issue](https://github.com/lorelum/lumen-ui/issues/new/choose)：一次描述一个问题。缺陷请给出版本、安装方式、预期、实际结果及最小复现；组件或 API 建议请解释场景和已有组合为何不够。不要附带真实凭据、业务数据或未脱敏日志。安全问题走[私密报告](SECURITY.md)。
- 小修可直接开 PR。改动公共 API、主题默认值或安装方式前，先说明使用者会看到什么变化，以及如何迁移和验证。
- 改动可见行为时，同步对应文档及真实预览。组件开发从[组件开发规范](docs/development/组件开发规范.md)开始；`packages/ui` 负责组件，`packages/theme` 负责主题与材质，`apps/site` 和 `apps/playground` 负责文档及演示。
- 在 PR 里写明实际运行的检查、未覆盖范围，以及 AI 对实现、测试或审查的实质参与。依赖变更一并提交 `bun.lock`，不提交环境文件、生成产物或日志。

## 本地检查

```sh
bun run format:check
bun run lint
bun run typecheck
bun run test
bun run pack
```

`pack` 构建文档和示例，并在 `artifacts/` 生成可本地安装的归档，不会发布。修改安装或导出时，用独立消费项目安装归档，或用 shadcn CLI 从本地站点的 `/r/{name}.json` 安装，确认实际入口可用。发布操作见[发布手册](docs/development/开源发布.md)。
