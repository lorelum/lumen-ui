import { useState } from "react";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  LumenProvider,
  defineTheme,
} from "@lorelum/lumen-ui";
import { Field, FieldLabel } from "@lorelum/lumen-ui/components/field";

const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

export default function ThemeColors() {
  const [brand, setBrand] = useState("#007aff");
  const theme = defineTheme({ variables: { default: { "--brand": brand } } });
  return (
    <LumenProvider theme={theme} className="flex w-full flex-col gap-6">
      <Field className="max-w-48">
        <FieldLabel htmlFor="palette-brand">品牌色</FieldLabel>
        <input
          id="palette-brand"
          type="color"
          value={brand}
          onInput={(event) => setBrand(event.currentTarget.value)}
          className="h-9 w-full cursor-pointer rounded-lg border border-border"
        />
      </Field>
      <div className="flex flex-col gap-3">
        {(["brand", "neutral"] as const).map((palette) => (
          <div key={palette} className="flex flex-col gap-2">
            <span className="text-xs text-muted-foreground">
              {palette === "brand" ? "品牌色阶" : "中性色阶"}
            </span>
            <div className="grid grid-cols-11 gap-1">
              {steps.map((step) => (
                <div key={step} className="flex flex-col items-center gap-1">
                  <span
                    className="h-9 w-full rounded-md"
                    style={{ backgroundColor: `var(--${palette}-${step})` }}
                  />
                  <span className="text-[9px] text-muted-foreground">{step}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {(["light", "dark"] as const).map((mode) => (
          <LumenProvider
            key={mode}
            mode={mode}
            className="flex flex-col gap-4 rounded-xl border border-border bg-background p-5 text-foreground"
          >
            <span className="text-xs text-muted-foreground">
              {mode === "light" ? "亮色" : "暗色"}
            </span>
            <Card>
              <CardHeader>
                <CardTitle>Default</CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-sm text-muted-foreground">表面、文字与边缘保持中性。</span>
              </CardContent>
            </Card>
            <div className="flex flex-wrap gap-3">
              <Button size="sm">Primary</Button>
              <Button size="sm" variant="glass" color="default">
                Default
              </Button>
              <Button size="sm" color="danger">
                Danger
              </Button>
            </div>
          </LumenProvider>
        ))}
      </div>
    </LumenProvider>
  );
}
