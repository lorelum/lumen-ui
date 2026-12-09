# Changelog

All notable changes to LumenUI are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

## [1.1.0] - 2026-12-08

### Added

- **Global, scoped, and per-component material degradation**: Added `materialMode?: "optical" | "reduced" | "flat"` on `LumenProvider` (inheritable and overridable in nested scopes, mirrored to `ToastPrimitive.Portal`, with OS `prefers-reduced-transparency: reduce` support) plus the built-in `"flat"` preset (`material="flat"` / `flatMaterialPreset`), `applyMaterialMode`, and `materialModeOptions`. (#15)
- **Material Layering Guide & live showcase controls**: Added bilingual best-practice docs (`/docs/theme/material-guidelines` and `/en/docs/theme/material-guidelines`) and live `Optical / Reduced / Flat` switchers on the site Hero stage and Template showcase. (#15)

### Fixed

- **Optical glass rendering & 60 FPS scroll stability**: Replaced `.lumen-material::before` + `mask-image` with single-pass `box-shadow` refraction/specular bevels to eliminate Chromium/Skia tile corruption in scrolling tables, suppressed nested `backdrop-filter` passes while keeping portaled overlays blurred, and tuned `controlMaterial("glass" | "clear")` with `defineTheme` override precedence. (#15)
- **`Spinner`, `Progress`, and `PromptInput` rendering**: Restored the breathing single-arc indeterminate `Spinner` / `Progress.Circular`, eliminated cardinal-edge SVG clipping and SVG `<mask>` animation glitches, removed redundant 4px track blur on linear `Progress.Track`, and made `<PromptInput material="flat">` cleanly disable outer glass shadows and focus glow. (#15)
- **Color system & nested `LumenProvider` wiring**: Fixed color scheme inheritance, contrast foregrounds on custom/brand accents, light/dark bevel scoping, and nested provider scheme polarity switching across `Checkbox`, `Radio`, `Avatar.Artwork`, `CodeBlock`, `Toast`, and site previews. (#14)
- **Documentation & dependencies**: Replaced stretched OG/README preview images with crisp 1200×630 EN/ZH captures (#13) and updated Bun/devDependencies and GitHub Actions (#5, #6, #12).

## [1.0.0] - 2026-12-05

Initial public open-source release of LumenUI under the MIT License.

### Added

- **`@lorelum/lumen-ui`**: 52 Base UI–powered accessible foundation components and 13 protocol-agnostic AI workbench Pro components (`AppShell`, `Conversation`, `Message`, `ModelSelector`, `PageHeader`, `Plan`, `PromptInput`, `Question`, `Reasoning`, `Sidebar`, `Sources`, `ToolCall`, `ToolConfirmation`) with tree-shakeable subpath exports and bundled `@lorelum/lumen-ui/theme.css`.
- **Linen Optical Material System**: `LumenProvider`, `useMaterial`, `defineTheme`, light and dark modes, Glacier Sky Blue and Obsidian color schemes, tiered backdrop blur (real optical blur on floating overlays and explicit optical surfaces, zero-blur crisp surfaces for in-flow containers and inline controls), and pointer-responsive surface highlights.
- **`@lorelum/lumen-ui-tool-presets`**: Optional `ToolCall` presentation presets for file reads, unified edit diffs (`@pierre/diffs`), and terminal command outputs.
- **Bilingual Documentation Site**: Chinese (`/`) and English (`/en`) docs with static full-text search (`⌘K`), `/llms.txt` and `/en/llms.txt` markdown indexes, interactive `/lumen` Material Studio, and inline Dashboard & Agent workbench showcases.
