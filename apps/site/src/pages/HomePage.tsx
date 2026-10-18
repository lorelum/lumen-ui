import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Button } from "@lorelum/lum-ui/components/button";
import { ExampleFrame } from "../features/showcase/ExampleFrame";
import { AppearanceControls } from "../features/appearance/AppearanceControls";
export function HomePage() {
  return (
    <>
      <header className="site-nav">
        <Link to="/" className="site-wordmark">
          Lum UI
        </Link>
        <nav aria-label="主导航">
          <a href="#example">示例</a>
          <Link to="/docs">文档</Link>
          <Link to="/docs/$" params={{ _splat: "components/button" }}>
            组件
            <ArrowUpRight size={14} />
          </Link>
        </nav>
      </header>
      <main className="home-content">
        <section className="home-intro">
          <div>
            <h1>从组件，到界面。</h1>
            <p>基于 shadcn/ui 与 Base UI，在真实页面里调整外观，再带进你的项目。</p>
          </div>
          <Button nativeButton={false} render={<Link to="/docs" />}>
            开始使用
            <ArrowRight data-icon="inline-end" />
          </Button>
        </section>
        <section id="example" aria-label="Dashboard 示例">
          <div className="showcase-heading">
            <h2>Dashboard</h2>
            <a href="/examples/dashboard/" target="_blank" rel="noreferrer">
              独立打开
              <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="showcase-frame">
            <ExampleFrame />
          </div>
          <AppearanceControls />
          <p className="showcase-caption">
            预览使用真实组件。调整外观会保留示例中的操作；具名预设仅有 Linen。
          </p>
        </section>
        <section className="home-links">
          <Link to="/docs/$" params={{ _splat: "installation" }}>
            <h2>
              接入项目
              <ArrowUpRight size={16} />
            </h2>
            <p>安装、Tailwind 配置与按需导入。</p>
          </Link>
          <Link to="/docs/$" params={{ _splat: "theme" }}>
            <h2>
              调整外观
              <ArrowUpRight size={16} />
            </h2>
            <p>颜色、圆角与局部主题的使用方式。</p>
          </Link>
          <Link to="/docs/$" params={{ _splat: "components/button" }}>
            <h2>
              浏览组件
              <ArrowUpRight size={16} />
            </h2>
            <p>查看示例、复制源码与查阅参数。</p>
          </Link>
        </section>
      </main>
      <footer className="site-footer">
        Lum UI<span>基于 shadcn/ui · Base UI · Vite</span>
      </footer>
    </>
  );
}
