import { useState } from "react";
import { Brain, ChevronDown, FileText, Shield } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Dropdown } from "@lorelum/lumen-ui/components/dropdown";
import { ModelSelector, type ModelSelectorModel } from "@lorelum/lumen-ui/pro/model-selector";
import { PromptInput } from "@lorelum/lumen-ui/pro/prompt-input";

type DemoModel = ModelSelectorModel & { reasoning: string[]; defaultReasoning?: string };
const models: DemoModel[] = [
  {
    id: "demo/standard",
    name: "Lumen Standard",
    provider: { id: "demo", name: "示例服务" },
    reasoning: [],
  },
  {
    id: "demo/reason",
    name: "Lumen Reason",
    provider: { id: "demo", name: "示例服务" },
    reasoning: ["快速", "深入"],
    defaultReasoning: "快速",
  },
];
const permissions = [
  { id: "read", label: "只读", description: "仅查看资料，不修改工作区" },
  { id: "edit", label: "允许编辑", description: "允许修改工作区；外部操作另行确认" },
];
export default function PromptInputSettings() {
  const [model, setModel] = useState<DemoModel | null>(models[1]);
  const [reasoning, setReasoning] = useState<string | undefined>(models[1].defaultReasoning);
  const [permission, setPermission] = useState("read");
  const [context, setContext] = useState(false);
  const [draft, setDraft] = useState("");
  const [result, setResult] = useState("");
  return (
    <div className="w-full max-w-2xl space-y-3">
      <PromptInput
        submitDisabled={!draft.trim() || !model || Boolean(model.reasoning.length && !reasoning)}
        onSubmit={() => {
          setResult(
            `${model?.name}${reasoning ? ` · ${reasoning}` : ""} · ${permissions.find((item) => item.id === permission)?.label}${context ? " · 已带入项目说明" : ""}：${draft}`,
          );
          setDraft("");
        }}
      >
        {context && (
          <PromptInput.Header>
            <span className="flex items-center gap-2">
              <FileText aria-hidden="true" className="size-4" />
              项目说明.md
              <Button variant="clear" color="default" size="sm" onClick={() => setContext(false)}>
                移除上下文
              </Button>
            </span>
          </PromptInput.Header>
        )}
        <PromptInput.Textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="根据项目资料，描述接下来要完成的任务…"
        />
        <PromptInput.Footer>
          <PromptInput.Tools>
            <Dropdown>
              <Dropdown.Trigger
                render={
                  <Button variant="clear" color="default" size="icon-sm" aria-label="添加上下文" />
                }
              >
                <FileText />
              </Dropdown.Trigger>
              <Dropdown.Content>
                <Dropdown.CheckboxItem checked={context} onCheckedChange={setContext} closeOnClick>
                  项目说明.md
                </Dropdown.CheckboxItem>
              </Dropdown.Content>
            </Dropdown>
            <ModelSelector
              items={models}
              value={model}
              onValueChange={(next) => {
                setModel(next);
                setReasoning(
                  next?.reasoning.includes(reasoning ?? "") ? reasoning : next?.defaultReasoning,
                );
              }}
            />
            {model && model.reasoning.length > 0 && (
              <Dropdown>
                <Dropdown.Trigger render={<Button variant="clear" color="default" size="sm" />}>
                  <Brain aria-hidden="true" />
                  {reasoning ?? "选择推理档位"}
                  <ChevronDown aria-hidden="true" />
                </Dropdown.Trigger>
                <Dropdown.Content>
                  <Dropdown.RadioGroup value={reasoning ?? ""} onValueChange={setReasoning}>
                    {model.reasoning.map((item) => (
                      <Dropdown.RadioItem key={item} value={item} closeOnClick>
                        {item}
                      </Dropdown.RadioItem>
                    ))}
                  </Dropdown.RadioGroup>
                </Dropdown.Content>
              </Dropdown>
            )}
            <Dropdown>
              <Dropdown.Trigger render={<Button variant="clear" color="default" size="sm" />}>
                <Shield aria-hidden="true" />
                {permissions.find((item) => item.id === permission)?.label}
                <ChevronDown aria-hidden="true" />
              </Dropdown.Trigger>
              <Dropdown.Content>
                <Dropdown.RadioGroup value={permission} onValueChange={setPermission}>
                  {permissions.map((item) => (
                    <Dropdown.RadioItem key={item.id} value={item.id} closeOnClick>
                      <span className="flex flex-col">
                        <span>{item.label}</span>
                        <span className="text-xs text-muted-foreground">{item.description}</span>
                      </span>
                    </Dropdown.RadioItem>
                  ))}
                </Dropdown.RadioGroup>
              </Dropdown.Content>
            </Dropdown>
          </PromptInput.Tools>
          <PromptInput.Actions>
            <PromptInput.Submit />
          </PromptInput.Actions>
        </PromptInput.Footer>
      </PromptInput>
      {result && (
        <p role="status" className="text-sm text-muted-foreground">
          {result}
        </p>
      )}
    </div>
  );
}
