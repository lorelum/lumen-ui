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
  const [slowFade, setSlowFade] = useState(false);
  const theme = defineTheme({
    variables: {
      default: {
        "--scrollbar-width": "thin",
        "--scrollbar-size": "8px",
        "--scrollbar-thin-size": "4px",
        "--scrollbar-hover-size": "8px",
        "--scrollbar-fade-duration": slowFade ? "800ms" : "180ms",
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
        onClick={() => setSlowFade(!slowFade)}
      >
        {slowFade ? "恢复默认淡出" : "延长淡出时间"}
      </Button>
      <LumenProvider theme={theme}>
        <CodeBlock code={code} language="json" maxLines={4} copyable={false} />
      </LumenProvider>
    </div>
  );
}
