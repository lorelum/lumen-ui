import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";
import { LumenProvider, defineTheme } from "@lorelum/lumen-ui/themes";

const code = JSON.stringify(
  {
    name: "LumenUI",
    features: [
      "syntax highlighting",
      "line limits",
      "native scrolling",
      "theme variables",
      "nested providers",
    ],
  },
  null,
  2,
);

export default function ThemeScrollbars() {
  const [wide, setWide] = useState(false);
  const theme = defineTheme({
    variables: {
      default: {
        "--scrollbar-width": wide ? "auto" : "thin",
        "--scrollbar-size": wide ? "12px" : "8px",
        "--scrollbar-thumb": "var(--primary)",
        "--scrollbar-track": "var(--muted)",
      },
    },
  });

  return (
    <div className="grid w-full max-w-xl gap-4">
      <Button
        className="justify-self-start"
        size="sm"
        variant="solid"
        color="default"
        onClick={() => setWide(!wide)}
      >
        {wide ? "切换为细滚动条" : "切换为标准宽度"}
      </Button>
      <LumenProvider theme={theme}>
        <CodeBlock code={code} language="json" maxLines={4} copyable={false} />
      </LumenProvider>
    </div>
  );
}
