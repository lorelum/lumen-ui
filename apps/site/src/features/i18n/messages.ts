import type { SiteLocale } from "./locale";
import type { SearchCategory } from "../search/types";

export interface SiteMessages {
  skipToContent: string;
  nav: {
    ariaLabel: string;
    docs: string;
    components: string;
    materials: string;
    examples: string;
    searchPlaceholder: string;
    searchLabel: string;
    switchToDark: string;
    switchToLight: string;
    colorSchemeLabel: string;
    schemes: {
      blue: string;
      obsidian: string;
    };
    switchLocaleLabel: string;
    switchLocaleShort: string;
    githubLabel: string;
  };
  search: {
    dialogTitle: string;
    placeholder: string;
    loading: string;
    errorTitle: string;
    retry: string;
    empty: string;
    quickLinksHeading: string;
    resultsHeading: string;
    categories: Record<SearchCategory, string>;
    hints: {
      navigate: string;
      select: string;
      close: string;
    };
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    copy: string;
    copied: string;
    stage: {
      presetAria: string;
      tunerLink: string;
    };
  };
  showcase: {
    eyebrow: string;
    title: string;
    description: string;
    demoSelectLabel: string;
    agentTitle: string;
    dashboardTitle: string;
    openStandalone: string;
    openStandaloneSr: string;
    toolbar: {
      accent: string;
      radius: string;
      materialMode: string;
      materialModes: {
        optical: string;
        reduced: string;
        flat: string;
      };
      reset: string;
    };
  };
  directory: {
    title: string;
    description: string;
    allDocs: string;
    filters: {
      all: string;
      base: string;
      pro: string;
      presets: string;
    };
  };
  install: {
    title: string;
    description: string;
    guideLink: string;
  };
  docPage: {
    fallbackNote: string;
    notFoundTitle: string;
    notFoundDescription: string;
    backToDocs: string;
  };
  footer: {
    license: string;
    docs: string;
    components: string;
    materials: string;
    toolPresets: string;
    llms: string;
    github: string;
  };
}

const zh: SiteMessages = {
  skipToContent: "跳到主要内容",
  nav: {
    ariaLabel: "主导航",
    docs: "文档",
    components: "组件",
    materials: "材质调参",
    examples: "应用模板",
    searchPlaceholder: "搜索文档与组件...",
    searchLabel: "搜索文档（快捷键 Command + K）",
    switchToDark: "切换到暗色模式",
    switchToLight: "切换到亮色模式",
    colorSchemeLabel: "切换主题配色",
    schemes: {
      blue: "天青蓝",
      obsidian: "曜石黑",
    },
    switchLocaleLabel: "切换到英文版",
    switchLocaleShort: "EN",
    githubLabel: "访问 LumenUI GitHub 仓库",
  },
  search: {
    dialogTitle: "全站文档搜索",
    placeholder: "搜索组件、Pro 组合、材质或安装指南...",
    loading: "正在载入索引...",
    errorTitle: "搜索索引载入失败，请稍后重试。",
    retry: "重试",
    empty: "没有找到匹配的文档。",
    quickLinksHeading: "常用入口",
    resultsHeading: "匹配结果",
    categories: {
      guide: "指南",
      theme: "主题与材质",
      component: "基础组件",
      pro: "Pro 组件",
      extension: "扩展",
    },
    hints: {
      navigate: "切换",
      select: "打开",
      close: "关闭",
    },
  },
  hero: {
    eyebrow: "MIT 开源 · React 19 · Base UI · Tailwind v4",
    titleLine1: "光学玻璃质感，",
    titleLine2: "为现代应用与 AI 工作台而生。",
    description:
      "65 个可组合组件与 Linen 光学材质系统，一个 npm 包开箱即用，按子路径自动 Tree-shake。",
    primaryCta: "开始使用",
    secondaryCta: "浏览组件",
    copy: "复制",
    copied: "已复制命令",
    stage: {
      presetAria: "切换玻璃材质预设",
      tunerLink: "完整材质调参",
    },
  },
  showcase: {
    eyebrow: "应用模板",
    title: "从真实工作台起步。",
    description: "在 Dashboard 与 Agent 工作台间即时切换，实时调整亮暗、配色与圆角。",
    demoSelectLabel: "选择应用模板",
    agentTitle: "Agent 工作台",
    dashboardTitle: "Dashboard",
    openStandalone: "新窗口打开",
    openStandaloneSr: "（新标签页）",
    toolbar: {
      accent: "配色方案",
      radius: "圆角",
      materialMode: "材质档位",
      materialModes: {
        optical: "光学",
        reduced: "低透",
        flat: "平面",
      },
      reset: "重置",
    },
  },
  directory: {
    title: "65 个组件，开箱组合。",
    description: "52 个 Base UI 基础组件、13 个协议无关 AI Pro 组合，以及可选 Tool Presets。",
    allDocs: "查看完整文档",
    filters: {
      all: "全部",
      base: "基础组件",
      pro: "AI Pro",
      presets: "工具预设",
    },
  },
  install: {
    title: "一行命令即可上手。",
    description:
      "安装 @lorelum/lumen-ui，内置 Linen 主题变量、光学材质引擎与完整 TypeScript 类型。",
    guideLink: "完整安装指南",
  },
  docPage: {
    fallbackNote: "当前页面暂未提供其他语言译文。",
    notFoundTitle: "页面不存在",
    notFoundDescription: "未找到对应的文档页面。",
    backToDocs: "返回文档首页",
  },
  footer: {
    license: "MIT Open Source",
    docs: "文档",
    components: "组件",
    materials: "材质调参",
    toolPresets: "工具预设",
    llms: "llms.txt",
    github: "GitHub",
  },
};

const en: SiteMessages = {
  skipToContent: "Skip to main content",
  nav: {
    ariaLabel: "Primary navigation",
    docs: "Docs",
    components: "Components",
    materials: "Materials",
    examples: "Templates",
    searchPlaceholder: "Search docs & components...",
    searchLabel: "Search documentation (Command + K)",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    colorSchemeLabel: "Switch color scheme",
    schemes: {
      blue: "Glacier Sky",
      obsidian: "Obsidian",
    },
    switchLocaleLabel: "Switch to Chinese",
    switchLocaleShort: "中文",
    githubLabel: "Open LumenUI on GitHub",
  },
  search: {
    dialogTitle: "Search documentation",
    placeholder: "Search components, Pro blocks, materials, or guides...",
    loading: "Loading search index...",
    errorTitle: "Could not load search index.",
    retry: "Retry",
    empty: "No matching documentation found.",
    quickLinksHeading: "Popular pages",
    resultsHeading: "Results",
    categories: {
      guide: "Guide",
      theme: "Theme",
      component: "Component",
      pro: "Pro",
      extension: "Extension",
    },
    hints: {
      navigate: "Navigate",
      select: "Open",
      close: "Close",
    },
  },
  hero: {
    eyebrow: "MIT Open Source · React 19 · Base UI · Tailwind v4",
    titleLine1: "Optical glass UI,",
    titleLine2: "built for modern apps & AI.",
    description:
      "65 composable components and the Linen optical glass system in one tree-shakeable npm package.",
    primaryCta: "Get Started",
    secondaryCta: "Components",
    copy: "Copy",
    copied: "Command copied",
    stage: {
      presetAria: "Switch glass material preset",
      tunerLink: "Material Tuner",
    },
  },
  showcase: {
    eyebrow: "Live templates",
    title: "Start closer to finished.",
    description:
      "Switch seamlessly between Dashboard and Agent Workbench with live mode, color, and radius controls.",
    demoSelectLabel: "Select template",
    agentTitle: "Agent Workbench",
    dashboardTitle: "Dashboard",
    openStandalone: "Open standalone",
    openStandaloneSr: "(opens in new tab)",
    toolbar: {
      accent: "Accent",
      radius: "Radius",
      materialMode: "Material mode",
      materialModes: {
        optical: "Optical",
        reduced: "Reduced",
        flat: "Flat",
      },
      reset: "Reset",
    },
  },
  directory: {
    title: "65 components, ready to compose.",
    description:
      "52 Base UI primitives, 13 protocol-agnostic AI Pro blocks, and optional Tool Presets.",
    allDocs: "Browse all docs",
    filters: {
      all: "All",
      base: "Base",
      pro: "AI Pro",
      presets: "Tool Presets",
    },
  },
  install: {
    title: "Install in one command.",
    description: "Ships with Linen theme CSS, optical material hooks, and full TypeScript types.",
    guideLink: "Full installation guide",
  },
  docPage: {
    fallbackNote:
      "This page is currently available in Chinese; English translation is in progress.",
    notFoundTitle: "Page not found",
    notFoundDescription: "The requested documentation page could not be found.",
    backToDocs: "Back to docs",
  },
  footer: {
    license: "MIT Open Source",
    docs: "Docs",
    components: "Components",
    materials: "Materials",
    toolPresets: "Tool Presets",
    llms: "llms.txt",
    github: "GitHub",
  },
};

export const siteMessages: Record<SiteLocale, SiteMessages> = { zh, en };

export function getSiteMessages(locale: SiteLocale): SiteMessages {
  return siteMessages[locale];
}
