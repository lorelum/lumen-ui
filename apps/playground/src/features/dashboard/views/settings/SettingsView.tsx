import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Card } from "@lorelum/lumen-ui/components/card";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Label } from "@lorelum/lumen-ui/components/label";
import { NumberInput } from "@lorelum/lumen-ui/components/number-input";
import { Radio } from "@lorelum/lumen-ui/components/radio";
import { Slider } from "@lorelum/lumen-ui/components/slider";
import { Switch } from "@lorelum/lumen-ui/components/switch";
import { useToastManager } from "@lorelum/lumen-ui/components/toast";

export function SettingsView() {
  const toast = useToastManager();
  const [digest, setDigest] = useState("daily");
  const [blur, setBlur] = useState(14);
  const [realtime, setRealtime] = useState(true);
  const [autoArchive, setAutoArchive] = useState(false);
  const [concurrency, setConcurrency] = useState<number | null>(6);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="rounded-2xl border border-border/60 bg-card/90">
        <Card.Header>
          <Card.Title className="text-[15px]">界面与动效</Card.Title>
          <Card.Description>调整工作台玻璃雾化与实时同步行为。</Card.Description>
        </Card.Header>
        <Card.Content className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">实时状态推送</p>
              <p className="text-xs text-muted-foreground">项目更新时立即刷新指标与列表</p>
            </div>
            <Switch checked={realtime} onCheckedChange={setRealtime} aria-label="实时状态推送" />
          </div>

          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">完成后自动归档</p>
              <p className="text-xs text-muted-foreground">交付率达到 100% 后移出活跃列表</p>
            </div>
            <Switch
              checked={autoArchive}
              onCheckedChange={setAutoArchive}
              aria-label="完成后自动归档"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">浮层雾化强度</span>
              <span className="font-mono text-muted-foreground">{blur}px</span>
            </div>
            <Slider
              value={blur}
              min={4}
              max={28}
              step={2}
              aria-label="浮层雾化强度"
              onValueChange={(value) => {
                if (typeof value === "number") setBlur(value);
              }}
            />
          </div>
        </Card.Content>
      </Card>

      <Card className="rounded-2xl border border-border/60 bg-card/90">
        <Card.Header>
          <Card.Title className="text-[15px]">提醒与并发配额</Card.Title>
          <Card.Description>配置工作空间通知频率与单次并行评审上限。</Card.Description>
        </Card.Header>
        <Card.Content className="space-y-5">
          <Radio.Group
            value={digest}
            onValueChange={(value) => {
              if (typeof value === "string") setDigest(value);
            }}
            aria-label="通知频率"
          >
            <Label>
              <Radio value="daily" />
              每日早间汇总
            </Label>
            <Label>
              <Radio value="weekly" />
              每周五汇总
            </Label>
            <Label>
              <Radio value="mute" />
              仅重要提及
            </Label>
          </Radio.Group>

          <Field className="max-w-48">
            <Field.Label>并行评审上限</Field.Label>
            <NumberInput
              min={1}
              max={20}
              value={concurrency}
              onValueChange={(value) => setConcurrency(value)}
            >
              <NumberInput.Group>
                <NumberInput.Decrement />
                <NumberInput.Input />
                <NumberInput.Increment />
              </NumberInput.Group>
            </NumberInput>
          </Field>

          <div className="pt-1">
            <Button
              size="sm"
              onClick={() =>
                toast.add({
                  title: "偏好设置已保存",
                  description: `雾化 ${blur}px · 上限 ${concurrency ?? 6} 个并发评审`,
                  type: "success",
                })
              }
            >
              保存设置
            </Button>
          </div>
        </Card.Content>
      </Card>
    </div>
  );
}
