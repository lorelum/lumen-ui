# Changelog

All notable changes to LumenUI are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-05

Initial public open-source release of LumenUI under the MIT License.

### Added

- **`@lorelum/lumen-ui`**: 52 Base UI–powered accessible foundation components and 13 protocol-agnostic AI workbench Pro components (`AppShell`, `Conversation`, `Message`, `ModelSelector`, `PageHeader`, `Plan`, `PromptInput`, `Question`, `Reasoning`, `Sidebar`, `Sources`, `ToolCall`, `ToolConfirmation`) with tree-shakeable subpath exports and bundled `@lorelum/lumen-ui/theme.css`.
- **Linen Optical Material System**: `LumenProvider`, `useMaterial`, `defineTheme`, light and dark modes, Glacier Sky Blue and Obsidian color schemes, tiered backdrop blur (real optical blur on floating overlays and explicit optical surfaces, zero-blur crisp surfaces for in-flow containers and inline controls), and pointer-responsive surface highlights.
- **`@lorelum/lumen-ui-tool-presets`**: Optional `ToolCall` presentation presets for file reads, unified edit diffs (`@pierre/diffs`), and terminal command outputs.
- **Bilingual Documentation Site**: Chinese (`/`) and English (`/en`) docs with static full-text search (`⌘K`), `/llms.txt` and `/en/llms.txt` markdown indexes, interactive `/lumen` Material Studio, and inline Dashboard & Agent workbench showcases.
