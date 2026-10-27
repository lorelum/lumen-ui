import { Markdown, type MarkdownComponents } from "@lorelum/lumen-ui/components/markdown";
import { Alert } from "@lorelum/lumen-ui/components/alert";

const components: MarkdownComponents = {
  blockquote: ({ children }) => (
    <Alert>
      <Alert.Description>{children}</Alert.Description>
    </Alert>
  ),
};
export default function MarkdownCustom() {
  return (
    <Markdown className="max-w-xl" components={components}>
      {"正文继续使用默认排版。\n\n> 引用块可以组合为应用中的提示信息。"}
    </Markdown>
  );
}
