import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { ExampleFrame } from "../features/showcase/ExampleFrame";
import { AppearanceControls } from "../features/appearance/AppearanceControls";
export function HomePage() {
  return (
    <>
      <header className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-12 max-[900px]:px-6 max-[600px]:h-16">
        <Link to="/" className="text-[23px] font-semibold tracking-[-0.055em]">
          LumenUI
        </Link>
        <nav
          className="flex items-center gap-7 text-[13px] max-[600px]:gap-[18px]"
          aria-label="主导航"
        >
          <a className="flex items-center gap-[5px] hover:text-brand-ink" href="#example">
            示例
          </a>
          <Link className="flex items-center gap-[5px] hover:text-brand-ink" to="/docs">
            文档
          </Link>
          <Link className="flex items-center gap-[5px] hover:text-brand-ink" to="/lumen">
            Lumen
          </Link>
          <Link
            className="flex items-center gap-[5px] hover:text-brand-ink"
            to="/docs/$"
            params={{ _splat: "components/button" }}
          >
            组件
            <ArrowUpRight size={14} />
          </Link>
        </nav>
      </header>
      <main className="mx-auto max-w-[1440px] px-12 max-[900px]:px-6">
        <section className="flex items-center justify-between gap-8 pt-[72px] pb-[60px] max-[900px]:pt-12 max-[900px]:pb-10 max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-6">
          <div>
            <h1 className="text-[clamp(32px,4vw,48px)] font-normal leading-[1.3] tracking-[-0.045em]">
              从组件，到界面。
            </h1>
            <p className="mt-5 max-w-[620px] text-[15px] leading-[1.8] text-muted-foreground max-[600px]:text-sm">
              基于 shadcn/ui 与 Base UI，在真实页面里调整外观，再带进你的项目。
            </p>
          </div>
          <Button nativeButton={false} render={<Link to="/docs" />}>
            开始使用
            <ArrowRight data-icon="inline-end" />
          </Button>
        </section>
        <section id="example" aria-label="Dashboard 示例">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-medium">Dashboard</h2>
            <a
              className="flex items-center gap-1 text-xs text-muted-foreground"
              href="/examples/dashboard/"
              target="_blank"
              rel="noreferrer"
            >
              独立打开
              <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="overflow-hidden rounded-[20px] border border-border shadow-panel">
            <ExampleFrame />
          </div>
          <AppearanceControls />
          <p className="text-xs leading-[1.8] text-muted-foreground">
            预览使用真实组件。调整外观会保留示例中的操作；具名预设仅有 Linen。
          </p>
        </section>
        <section className="grid grid-cols-3 gap-12 py-[72px] max-[900px]:gap-6 max-[600px]:grid-cols-1 max-[600px]:gap-6 max-[600px]:py-12">
          <Link
            className="border-t border-[var(--border)] pt-6"
            to="/docs/$"
            params={{ _splat: "installation" }}
          >
            <h2 className="flex items-center justify-between text-base font-medium">
              接入项目
              <ArrowUpRight size={16} />
            </h2>
            <p className="mt-2.5 text-[13px] leading-[1.8] text-muted-foreground">
              安装、Tailwind 配置与按需导入。
            </p>
          </Link>
          <Link
            className="border-t border-[var(--border)] pt-6"
            to="/docs/$"
            params={{ _splat: "theme" }}
          >
            <h2 className="flex items-center justify-between text-base font-medium">
              调整外观
              <ArrowUpRight size={16} />
            </h2>
            <p className="mt-2.5 text-[13px] leading-[1.8] text-muted-foreground">
              颜色、圆角与局部主题的使用方式。
            </p>
          </Link>
          <Link
            className="border-t border-[var(--border)] pt-6"
            to="/docs/$"
            params={{ _splat: "components/button" }}
          >
            <h2 className="flex items-center justify-between text-base font-medium">
              浏览组件
              <ArrowUpRight size={16} />
            </h2>
            <p className="mt-2.5 text-[13px] leading-[1.8] text-muted-foreground">
              查看示例、复制源码与查阅参数。
            </p>
          </Link>
        </section>
      </main>
      <footer className="mx-auto flex max-w-[1440px] justify-between gap-5 px-12 pt-6 pb-9 text-xs text-muted-foreground max-[900px]:px-6 max-[600px]:flex-col max-[600px]:gap-2">
        LumenUI<span>基于 shadcn/ui · Base UI · Vite</span>
      </footer>
    </>
  );
}
