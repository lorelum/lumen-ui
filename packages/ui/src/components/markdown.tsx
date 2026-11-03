import { createContext, useContext, useMemo, type ComponentProps, type MouseEvent } from "react";
import { cn } from "cn";
import { Streamdown, defaultRehypePlugins, type Components } from "streamdown";
import { CodeBlock, type CodeBlockProps } from "./code-block";
import { Table } from "./table";
import styles from "./markdown/markdown.module.css";

export type MarkdownComponents = Components;
export type MarkdownProps = Omit<ComponentProps<"div">, "children"> & {
  children: string;
  streaming?: boolean;
  components?: MarkdownComponents;
  codeBlockProps?: Pick<
    CodeBlockProps,
    "maxHeight" | "maxLines" | "copyable" | "showHeader" | "material"
  >;
  onLinkClick?: (href: string, event: MouseEvent<HTMLAnchorElement>) => void;
};

const MarkdownContext = createContext<Pick<MarkdownProps, "codeBlockProps" | "onLinkClick">>({});
const rehypePlugins = [defaultRehypePlugins.sanitize!, defaultRehypePlugins.harden!];
const renderers: Components = {
  pre: ({ node }) => {
    const { codeBlockProps } = useContext(MarkdownContext);
    const code = node?.children.find(
      (child) => child.type === "element" && child.tagName === "code",
    );
    if (!code || code.type !== "element") return null;
    const classes = code.properties.className;
    const language = Array.isArray(classes)
      ? String(classes.find((value) => String(value).startsWith("language-")) ?? "").slice(9)
      : "";
    const content = code.children
      .map((child) => (child.type === "text" ? child.value : ""))
      .join("");
    return (
      <CodeBlock
        showHeader={false}
        {...codeBlockProps}
        code={content.replace(/\n$/, "")}
        language={language}
      />
    );
  },
  a: ({ node: _node, href, children, ...props }) => {
    const { onLinkClick } = useContext(MarkdownContext);
    return (
      <a
        {...props}
        data-lumen-action="auto"
        href={href}
        onClick={(event) => onLinkClick?.(href ?? "", event)}
      >
        {children}
      </a>
    );
  },
  table: ({ node: _node, ...props }) => <Table variant="plain" {...props} />,
  thead: ({ node: _node, ...props }) => <Table.Header {...props} />,
  tbody: ({ node: _node, ...props }) => <Table.Body {...props} />,
  tr: ({ node: _node, ...props }) => <Table.Row {...props} />,
  th: ({ node: _node, ...props }) => <Table.Head {...props} />,
  td: ({ node: _node, ...props }) => <Table.Cell {...props} />,
  p: ({ node: _node, ...props }) => <p {...props} />,
  strong: ({ node: _node, ...props }) => <strong {...props} />,
  h1: ({ node: _node, ...props }) => <h1 {...props} />,
  h2: ({ node: _node, ...props }) => <h2 {...props} />,
  h3: ({ node: _node, ...props }) => <h3 {...props} />,
  h4: ({ node: _node, ...props }) => <h4 {...props} />,
  h5: ({ node: _node, ...props }) => <h5 {...props} />,
  h6: ({ node: _node, ...props }) => <h6 {...props} />,
  ul: ({ node: _node, ...props }) => <ul {...props} />,
  ol: ({ node: _node, ...props }) => <ol {...props} />,
  li: ({ node: _node, ...props }) => <li {...props} />,
  blockquote: ({ node: _node, ...props }) => <blockquote {...props} />,
  hr: ({ node: _node, ...props }) => <hr {...props} />,
  inlineCode: ({ node: _node, ...props }) => <code {...props} />,
};

export function Markdown({
  children,
  streaming = false,
  components,
  codeBlockProps,
  onLinkClick,
  className,
  ...props
}: MarkdownProps) {
  const context = useMemo(() => ({ codeBlockProps, onLinkClick }), [codeBlockProps, onLinkClick]);
  const mergedComponents = useMemo(() => ({ ...renderers, ...components }), [components]);
  return (
    <div
      data-slot="markdown"
      data-streaming={streaming || undefined}
      className={cn(styles.root, className)}
      {...props}
    >
      <MarkdownContext.Provider value={context}>
        <Streamdown
          mode="streaming"
          isAnimating={streaming}
          parseIncompleteMarkdown={streaming}
          skipHtml
          rehypePlugins={rehypePlugins}
          components={mergedComponents}
          controls={false}
        >
          {children}
        </Streamdown>
      </MarkdownContext.Provider>
    </div>
  );
}
