import { useEffect, useRef, useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { ModelSelector } from "@lorelum/lumen-ui/pro/model-selector";

const models = [
  { id: "demo/standard", name: "Lumen Standard", provider: { id: "demo", name: "示例服务" } },
];
export default function ModelSelectorLoading() {
  const [state, setState] = useState<"error" | "loading" | "ready">("error");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  return (
    <ModelSelector items={state === "ready" ? models : []} loading={state === "loading"}>
      <ModelSelector.Trigger />
      <ModelSelector.Content>
        <ModelSelector.Search />
        <ModelSelector.Status>
          {state === "error" ? "无法读取示例目录，请重试。" : undefined}
        </ModelSelector.Status>
        {state === "ready" && <ModelSelector.Empty />}
        <ModelSelector.List />
        {state === "error" && (
          <ModelSelector.Footer>
            <Button
              variant="clear"
              color="default"
              size="sm"
              onClick={() => {
                setState("loading");
                timer.current = setTimeout(() => setState("ready"), 700);
              }}
            >
              重试加载
            </Button>
          </ModelSelector.Footer>
        )}
      </ModelSelector.Content>
    </ModelSelector>
  );
}
