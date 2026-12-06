import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { cn } from "cn";
import {
  ArrowUpRight,
  Bell,
  Pause,
  Pin,
  Play,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Accordion } from "@lorelum/lumen-ui/components/accordion";
import { Avatar } from "@lorelum/lumen-ui/components/avatar";
import { Badge } from "@lorelum/lumen-ui/components/badge";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Calendar } from "@lorelum/lumen-ui/components/calendar";
import { Card } from "@lorelum/lumen-ui/components/card";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { ColorPicker } from "@lorelum/lumen-ui/components/color-picker";
import { Combobox } from "@lorelum/lumen-ui/components/combobox";
import { Input } from "@lorelum/lumen-ui/components/input";
import { Label } from "@lorelum/lumen-ui/components/label";
import { NumberInput } from "@lorelum/lumen-ui/components/number-input";
import { Popup } from "@lorelum/lumen-ui/components/popup";
import { Progress } from "@lorelum/lumen-ui/components/progress";
import { Radio } from "@lorelum/lumen-ui/components/radio";
import { Select } from "@lorelum/lumen-ui/components/select";
import { Shimmer } from "@lorelum/lumen-ui/components/shimmer";
import { Slider } from "@lorelum/lumen-ui/components/slider";
import { Status } from "@lorelum/lumen-ui/components/status";
import { Switch } from "@lorelum/lumen-ui/components/switch";
import { Tabs } from "@lorelum/lumen-ui/components/tabs";
import { useToastManager } from "@lorelum/lumen-ui/components/toast";
import { Toggle } from "@lorelum/lumen-ui/components/toggle";
import { TokenCounter } from "@lorelum/lumen-ui/components/token-counter";
import { Tooltip } from "@lorelum/lumen-ui/components/tooltip";
import { Plan, type PlanStepData } from "@lorelum/lumen-ui/pro/plan";
import { Sources } from "@lorelum/lumen-ui/pro/sources";
import { ToolCall, type ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";
import {
  ToolConfirmation,
  type ToolConfirmationStatus,
} from "@lorelum/lumen-ui/pro/tool-confirmation";
import {
  appearancePrimaryColor,
  contrastForeground,
  LumenProvider,
  materialModeOptions,
  useMaterial,
} from "@lorelum/lumen-ui/themes";
import { useAppearance } from "../appearance/appearance-context";
import { localePath, useSiteLocale } from "../i18n/locale";
import { AtmosphericCanvas } from "./AtmosphericCanvas";

const stagePresets = ["clear", "balanced", "panel", "smoked"] as const;
type StagePreset = (typeof stagePresets)[number];

const lightSwatchPresets = [
  "#2296f8",
  "#6366f1",
  "#10b981",
  "#f59e0b",
  "#ec4899",
  "#18181b",
] as const;
const darkSwatchPresets = [
  "#52b2ff",
  "#6366f1",
  "#10b981",
  "#f59e0b",
  "#ec4899",
  "#f4f4f5",
] as const;
const frameworks = ["React 19", "Tailwind CSS v4", "Base UI", "Vite 8", "TypeScript", "TanStack"];

export function HeroComponentStage() {
  const locale = useSiteLocale();
  const { t } = useTranslation();
  const { settings, update } = useAppearance();
  const toast = useToastManager();
  const isZh = locale === "zh";
  const stageRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const node = stageRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin: "0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Interactive optical & color state synced with site color scheme and live ColorPicker
  const [preset, setPreset] = useState<StagePreset>("balanced");
  const [customColor, setCustomColor] = useState<string | null>(null);
  const [trackedScheme, setTrackedScheme] = useState(settings.color);
  if (trackedScheme !== settings.color) {
    setTrackedScheme(settings.color);
    setCustomColor(null);
  }
  const schemeColor = appearancePrimaryColor(settings.color, settings.mode);
  const activeColor = customColor ?? schemeColor;
  const swatchPresets = settings.mode === "dark" ? darkSwatchPresets : lightSwatchPresets;
  const stageTheme = useMemo(() => {
    if (!customColor) return undefined;
    const foreground = contrastForeground(customColor) ?? "#ffffff";
    return {
      variables: {
        default: {
          "--brand": customColor,
          "--brand-ink": `oklch(from ${customColor} var(--control-ink-lightness) min(c, var(--control-ink-chroma)) h)`,
          "--primary-foreground": foreground,
          "--control-checked-foreground": foreground,
        },
      },
    };
  }, [customColor]);
  const [blur, setBlur] = useState(16);
  const [pointerGlow, setPointerGlow] = useState(true);
  const [orbMotion, setOrbMotion] = useState(true);
  const [pinned, setPinned] = useState(false);
  const [elevationStep, setElevationStep] = useState<number | null>(16);
  const [workspaceName, setWorkspaceName] = useState("Lumen Studio");

  // Interactive AI Pro state
  const [confirmStatus, setConfirmStatus] = useState<ToolConfirmationStatus>("pending");
  const [tokenUsage, setTokenUsage] = useState(78_400);

  // Interactive Calendar & Combobox state
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(() => new Date(2026, 9, 18));

  // Interactive Smoked Voice / Media Pill state
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [trackPos, setTrackPos] = useState(38);

  // Interactive Form / Toast Deck state
  const [importMode, setImportMode] = useState("subpath");
  const [syncScroll, setSyncScroll] = useState(true);
  const [autoFocus, setAutoFocus] = useState(false);
  const [toastIndex, setToastIndex] = useState(0);

  const liveSurface = useMaterial(
    { preset, blur },
    { surface: "control", shadow: "lg", interactive: pointerGlow },
  );

  const planSteps: readonly PlanStepData[] = isZh
    ? [
        { id: "1", title: "解析 Linen 光学材质 token", status: "completed" },
        { id: "2", title: "校验 65 个组件导出与类型", status: "completed" },
        {
          id: "3",
          title: "打包 dist 与 theme.css",
          status:
            confirmStatus === "allowed"
              ? "completed"
              : confirmStatus === "denied"
                ? "cancelled"
                : "waiting",
        },
      ]
    : [
        { id: "1", title: "Resolve Linen optical tokens", status: "completed" },
        { id: "2", title: "Verify 65 component exports", status: "completed" },
        {
          id: "3",
          title: "Build dist ESM & theme.css",
          status:
            confirmStatus === "allowed"
              ? "completed"
              : confirmStatus === "denied"
                ? "cancelled"
                : "waiting",
        },
      ];

  const demoCalls: readonly ToolCallData[] = [
    {
      id: "call-1",
      toolName: "Read",
      status: "completed",
      durationMs: 95,
      metadata: {
        label: isZh ? "读取材质预设" : "Read material presets",
        target: "packages/theme/src/presets/linen.css",
        activity: { kind: "read", resources: ["packages/theme/src/presets/linen.css"] },
      },
    },
    {
      id: "call-2",
      toolName: "Command",
      status: confirmStatus === "denied" ? "cancelled" : "completed",
      durationMs: 410,
      metadata: {
        label: isZh ? "运行测试套件" : "Run test suite",
        target: "bun test && bun run typecheck",
        activity: { kind: "command", count: 1 },
      },
    },
  ];

  const surfaceCardClass = "p-4";

  function fireDemoToast() {
    const samples = isZh
      ? [
          {
            title: "材质配方已应用",
            description: `预设 ${preset} · 模糊 ${blur}px`,
            type: "success" as const,
          },
          {
            title: "组件源码已复制",
            description: "可直接粘贴至项目 components/ui 目录。",
            type: "info" as const,
          },
          {
            title: "上下文接近 80% 阈值",
            description: "建议清理历史工具输出释放预算。",
            type: "warning" as const,
          },
        ]
      : [
          {
            title: "Material recipe applied",
            description: `Preset ${preset} · Blur ${blur}px`,
            type: "success" as const,
          },
          {
            title: "Component source ready",
            description: "Paste directly into components/ui.",
            type: "info" as const,
          },
          {
            title: "Context nearing 80% limit",
            description: "Trim older tool outputs to free tokens.",
            type: "warning" as const,
          },
        ];
    const next = samples[toastIndex % samples.length]!;
    setToastIndex((i) => i + 1);
    toast.add(next);
  }

  return (
    <LumenProvider ref={stageRef} theme={stageTheme}>
      <AtmosphericCanvas variant="hero" className="p-4 sm:p-6 lg:p-7">
        {/* Floating top preset bar */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Tabs
            value={preset}
            onValueChange={(value) => {
              if (
                value === "clear" ||
                value === "balanced" ||
                value === "panel" ||
                value === "smoked"
              ) {
                setPreset(value);
              }
            }}
          >
            <Tabs.List aria-label={t("hero.stage.presetAria")}>
              {stagePresets.map((item) => (
                <Tabs.Trigger key={item} value={item} className="capitalize">
                  {item}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
          </Tabs>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label={t("showcase.toolbar.materialMode")}
              className={cn(
                "inline-flex h-8 items-center gap-0.5 rounded-full border p-0.5",
                settings.materialMode === "flat"
                  ? "border-border bg-card"
                  : settings.materialMode === "reduced"
                    ? "border-black/[0.08] bg-white/95 dark:border-white/12 dark:bg-zinc-900/95"
                    : "border-black/[0.07] bg-white/75 backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/70",
              )}
            >
              {materialModeOptions.map((modeOption) => {
                const active = settings.materialMode === modeOption;
                return (
                  <button
                    key={modeOption}
                    type="button"
                    data-lumen-action=""
                    aria-pressed={active}
                    onClick={() => update({ materialMode: modeOption })}
                    className={cn(
                      "h-6.5 rounded-full px-2.5 text-xs font-medium transition-colors",
                      active
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {t(`showcase.toolbar.materialModes.${modeOption}`)}
                  </button>
                );
              })}
            </div>

            <Link
              to={localePath(locale, "/lumen")}
              className={cn(
                "inline-flex h-8 items-center gap-1 rounded-full border px-3 text-xs font-medium text-foreground/85 transition-colors hover:text-foreground",
                settings.materialMode === "flat"
                  ? "border-border bg-card hover:bg-muted"
                  : settings.materialMode === "reduced"
                    ? "border-black/[0.08] bg-white/95 hover:bg-white dark:border-white/12 dark:bg-zinc-900/95 dark:hover:bg-zinc-800"
                    : "border-black/[0.07] bg-white/75 backdrop-blur-md hover:bg-white dark:border-white/10 dark:bg-zinc-900/70 dark:hover:bg-zinc-800",
              )}
            >
              <SlidersHorizontal size={12} aria-hidden="true" />
              {t("hero.stage.tunerLink")}
              <ArrowUpRight size={12} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 3-column spatial floating desk — pure interactive LumenUI components */}
        <div className="grid items-start gap-4 lg:grid-cols-12">
          {/* Column 1: Living Optical Glass Card + Color & Blur Mixer */}
          <div className="space-y-4 lg:col-span-4">
            <div
              {...liveSurface}
              className={cn(
                liveSurface.className,
                "rounded-2xl p-4 transition-[background-color,box-shadow,backdrop-filter] duration-300",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <Tooltip>
                    <Tooltip.Trigger
                      render={
                        <button
                          type="button"
                          data-lumen-action=""
                          onClick={() => setOrbMotion((v) => !v)}
                          className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          aria-label={isZh ? "切换光球动效" : "Toggle artwork motion"}
                        />
                      }
                    >
                      <Avatar size="lg" color="primary">
                        <Avatar.Artwork paused={!orbMotion || !inView} aria-hidden="true" />
                      </Avatar>
                    </Tooltip.Trigger>
                    <Tooltip.Content>
                      {orbMotion
                        ? isZh
                          ? "点击暂停流光"
                          : "Click to pause motion"
                        : isZh
                          ? "点击恢复流光"
                          : "Click to resume motion"}
                    </Tooltip.Content>
                  </Tooltip>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold tracking-tight">{workspaceName}</p>
                    <p className="font-mono text-[11px] opacity-75">
                      {preset} · blur {blur}px
                    </p>
                  </div>
                </div>
                <Status
                  state={orbMotion && inView ? "running" : "waiting"}
                  size="sm"
                  variant="glass"
                >
                  <Status.Indicator />
                  <Status.Label>
                    {orbMotion ? (isZh ? "光学实时" : "Live") : isZh ? "已暂停" : "Paused"}
                  </Status.Label>
                </Status>
              </div>

              <div className="mt-4 space-y-3">
                <Input
                  size="sm"
                  value={workspaceName}
                  onChange={(event) => setWorkspaceName(event.target.value)}
                  aria-label={isZh ? "工作空间名称" : "Workspace name"}
                />
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="opacity-80">{isZh ? "指针跟随柔光" : "Pointer glow"}</span>
                  <Switch
                    size="sm"
                    checked={pointerGlow}
                    onCheckedChange={setPointerGlow}
                    aria-label={isZh ? "指针跟随柔光" : "Pointer glow"}
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <Button size="sm" onClick={fireDemoToast}>
                    <Sparkles data-icon="inline-start" className="size-3.5" />
                    {isZh ? "应用配方" : "Apply"}
                  </Button>
                  <Toggle
                    size="sm"
                    pressed={pinned}
                    onPressedChange={setPinned}
                    aria-label={isZh ? "置顶卡片" : "Pin card"}
                  >
                    <Pin data-icon="inline-start" className="size-3.5" />
                    {pinned ? (isZh ? "已置顶" : "Pinned") : isZh ? "置顶" : "Pin"}
                  </Toggle>
                </div>
              </div>
            </div>

            {/* Live ColorPicker + Blur Slider + Circular Progress + NumberInput */}
            <Card material="flat" shadow="sm" className={surfaceCardClass}>
              <ColorPicker
                variant="plain"
                value={activeColor}
                onValueChange={setCustomColor}
                aria-label={isZh ? "实时调色" : "Live tint color"}
              >
                <ColorPicker.Area className="h-24" />
                <div className="flex items-center gap-3">
                  <ColorPicker.Swatch className="size-8 shrink-0 rounded-lg" />
                  <ColorPicker.Sliders className="min-w-0 flex-1" />
                </div>
                <ColorPicker.Presets colors={swatchPresets} />
              </ColorPicker>

              <div className="mt-4 flex items-center gap-4 border-t border-border/60 pt-4">
                <Progress.Circular
                  value={Math.round((blur / 24) * 100)}
                  size="sm"
                  showValue
                  aria-label={isZh ? "模糊占比" : "Blur ratio"}
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      {isZh ? "模糊半径" : "Backdrop blur"}
                    </span>
                    <span className="font-mono text-foreground">{blur}px</span>
                  </div>
                  <Slider
                    value={blur}
                    min={0}
                    max={24}
                    step={2}
                    aria-label={isZh ? "模糊半径" : "Backdrop blur"}
                    onValueChange={(value) => {
                      if (typeof value === "number") setBlur(value);
                    }}
                  />
                </div>
                <div className="w-28 shrink-0">
                  <NumberInput
                    min={4}
                    max={32}
                    value={elevationStep}
                    onValueChange={setElevationStep}
                    aria-label={isZh ? "层级步进" : "Elevation step"}
                  >
                    <NumberInput.Group>
                      <NumberInput.Decrement />
                      <NumberInput.Input />
                      <NumberInput.Increment />
                    </NumberInput.Group>
                  </NumberInput>
                </div>
              </div>
            </Card>
          </div>

          {/* Column 2: AI Workbench Pro Stack + Live Frosted Calendar & Combobox */}
          <div className="space-y-4 lg:col-span-4">
            <Card material="flat" shadow="sm" className={cn(surfaceCardClass, "space-y-3")}>
              <Plan
                title={isZh ? "开源发布检查计划" : "Release verification plan"}
                steps={planSteps}
                defaultOpen={false}
              />
              <ToolCall
                calls={demoCalls}
                renderDetails={(call) => (
                  <div className="rounded-lg bg-muted/70 px-3 py-2 font-mono text-[11px] text-muted-foreground">
                    {call.metadata?.target} · {call.durationMs}ms
                  </div>
                )}
              />
              <ToolConfirmation status={confirmStatus}>
                <ToolConfirmation.Header
                  title={isZh ? "构建 npm 发行包" : "Build npm release bundle"}
                  description="@lorelum/lumen-ui · dist/theme.css"
                />
                <ToolConfirmation.Actions className="flex items-center justify-between gap-2 pt-2">
                  <div className="flex items-center gap-2">
                    <ToolConfirmation.Allow
                      onClick={() => {
                        setConfirmStatus("allowed");
                        toast.add({
                          title: isZh ? "已允许执行构建" : "Build action approved",
                          type: "success",
                        });
                      }}
                    >
                      {isZh ? "允许" : "Allow"}
                    </ToolConfirmation.Allow>
                    <ToolConfirmation.Deny
                      onClick={() => {
                        setConfirmStatus("denied");
                        toast.add({
                          title: isZh ? "已取消本次操作" : "Action denied",
                          type: "warning",
                        });
                      }}
                    >
                      {isZh ? "拒绝" : "Deny"}
                    </ToolConfirmation.Deny>
                  </div>
                  {confirmStatus !== "pending" && (
                    <Button
                      size="sm"
                      variant="clear"
                      color="default"
                      onClick={() => setConfirmStatus("pending")}
                    >
                      {isZh ? "重置" : "Reset"}
                    </Button>
                  )}
                </ToolConfirmation.Actions>
              </ToolConfirmation>

              <Sources aria-label={isZh ? "关联文档" : "Sources"}>
                <Sources.Item
                  index={1}
                  title={isZh ? "Linen 光学材质规范" : "Linen Optical Material Spec"}
                  description="useMaterial · transmission · edgeSoftness"
                />
              </Sources>

              <div className="space-y-1.5 border-t border-border/60 pt-3">
                <TokenCounter
                  value={tokenUsage}
                  limit={128_000}
                  variant="bar"
                  locale={isZh ? "zh-CN" : "en-US"}
                  className="w-full"
                >
                  <div className="flex items-center justify-between gap-3">
                    <TokenCounter.Value />
                    <TokenCounter.Circular />
                  </div>
                  <TokenCounter.Meter />
                </TokenCounter>
                <Slider
                  value={tokenUsage}
                  min={12_000}
                  max={142_000}
                  step={2_000}
                  aria-label={isZh ? "模拟上下文用量" : "Simulate context usage"}
                  onValueChange={(value) => {
                    if (typeof value === "number") setTokenUsage(value);
                  }}
                />
              </div>
            </Card>

            <Card material="flat" shadow="sm" className={cn(surfaceCardClass, "space-y-3")}>
              <Calendar
                mode="single"
                variant="plain"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="mx-auto w-fit"
              />
              <div className="border-t border-border/60 pt-3">
                <Combobox items={frameworks} defaultValue="React 19">
                  <Combobox.Control>
                    <Combobox.Input
                      aria-label={isZh ? "选择技术栈" : "Select framework"}
                      placeholder={isZh ? "搜索生态栈…" : "Search stack…"}
                    />
                    <Combobox.Clear />
                    <Combobox.Trigger />
                  </Combobox.Control>
                  <Combobox.Content>
                    <Combobox.Empty />
                    <Combobox.List>
                      {(item: string) => (
                        <Combobox.Item key={item} value={item}>
                          {item}
                        </Combobox.Item>
                      )}
                    </Combobox.List>
                  </Combobox.Content>
                </Combobox>
              </div>
            </Card>
          </div>

          {/* Column 3: Streaming Audio Player + Form, Popover, Accordion & Toast Deck */}
          <div className="space-y-4 lg:col-span-4">
            {/* Airy frosted optical glass streaming audio player over the glacier-sky backdrop */}
            <Card
              material={{
                preset: "balanced",
                tint: "var(--card)",
                transmission: 38,
                blur: 12,
                highlight: 54,
                edgeTintStrength: 0,
                foreground: "var(--card-foreground)",
              }}
              shadow="md"
              className={surfaceCardClass}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <Button
                    size="icon-sm"
                    onClick={() => setPlaying((v) => !v)}
                    aria-label={playing ? (isZh ? "暂停" : "Pause") : isZh ? "播放" : "Play"}
                  >
                    {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
                  </Button>
                  <div className="min-w-0">
                    <Shimmer
                      active={playing}
                      paused={!inView}
                      className="block truncate text-[13px] font-medium"
                    >
                      {playing
                        ? isZh
                          ? "Linen Voice · 正在流式合成"
                          : "Linen Voice · Streaming"
                        : isZh
                          ? "Linen Voice · 已暂停"
                          : "Linen Voice · Paused"}
                    </Shimmer>
                    <p className="mt-0.5 font-mono text-[11px] tabular-nums text-muted-foreground">
                      00:{String(trackPos).padStart(2, "0")} / 01:00
                    </p>
                  </div>
                </div>
                <Toggle
                  size="sm"
                  pressed={muted}
                  onPressedChange={setMuted}
                  aria-label={muted ? (isZh ? "取消静音" : "Unmute") : isZh ? "静音" : "Mute"}
                >
                  {muted ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
                </Toggle>
              </div>
              <div className="mt-3.5">
                <Slider
                  value={trackPos}
                  min={0}
                  max={60}
                  aria-label={isZh ? "语音进度" : "Playback progress"}
                  onValueChange={(value) => {
                    if (typeof value === "number") setTrackPos(value);
                  }}
                />
              </div>
            </Card>

            {/* Interactive Controls + Select + Popover + Toast + Accordion */}
            <Card material="flat" shadow="sm" className={cn(surfaceCardClass, "space-y-4")}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="flat" color="primary" size="sm">
                    Base UI
                  </Badge>
                  <Badge variant="flat" color="success" size="sm" dot>
                    MIT
                  </Badge>
                  <Badge variant="flat" size="sm">
                    Tailwind v4
                  </Badge>
                </div>
                <Popup>
                  <Popup.Trigger render={<Button variant="glass" color="default" size="sm" />}>
                    {isZh ? "浮层预览" : "Popover"}
                  </Popup.Trigger>
                  <Popup.Content align="end" className="w-64">
                    <Popup.Title>{isZh ? "共享弹层容器" : "Shared Portal"}</Popup.Title>
                    <Popup.Description>
                      {isZh
                        ? "Dialog、Select 与 Popup 自动继承最近 LumenProvider 的亮暗与配色。"
                        : "Dialogs, Selects, and Popups inherit the nearest LumenProvider automatically."}
                    </Popup.Description>
                  </Popup.Content>
                </Popup>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-2.5">
                  <Label className="text-xs">
                    <Checkbox checked={syncScroll} onCheckedChange={setSyncScroll} />
                    {isZh ? "自动隐藏滚动条" : "Auto-fade scrollbars"}
                  </Label>
                  <Label className="text-xs">
                    <Checkbox checked={autoFocus} onCheckedChange={setAutoFocus} />
                    {isZh ? "仅键盘焦点光晕" : "Focus-visible glow"}
                  </Label>
                </div>
                <Radio.Group
                  value={importMode}
                  onValueChange={(value) => {
                    if (typeof value === "string") setImportMode(value);
                  }}
                  aria-label={isZh ? "导入方式" : "Import style"}
                  className="gap-2"
                >
                  <Label className="text-xs">
                    <Radio value="subpath" />
                    {isZh ? "子路径按需导入" : "Subpath imports"}
                  </Label>
                  <Label className="text-xs">
                    <Radio value="barrel" />
                    {isZh ? "根入口导入" : "Root entry"}
                  </Label>
                </Radio.Group>
              </div>

              <div className="flex items-center gap-2">
                <Select
                  items={[
                    { value: "linen", label: "Linen Preset" },
                    { value: "clear", label: "Clear Surface" },
                    { value: "panel", label: "Panel Surface" },
                  ]}
                  defaultValue="linen"
                >
                  <Select.Trigger size="sm" className="flex-1" aria-label="Surface preset">
                    <Select.Value />
                  </Select.Trigger>
                  <Select.Content>
                    <Select.Item value="linen">Linen Preset</Select.Item>
                    <Select.Item value="clear">Clear Surface</Select.Item>
                    <Select.Item value="panel">Panel Surface</Select.Item>
                  </Select.Content>
                </Select>
                <Button size="sm" variant="glass" color="default" onClick={fireDemoToast}>
                  <Bell data-icon="inline-start" className="size-3.5" />
                  {isZh ? "触发 Toast" : "Fire Toast"}
                </Button>
              </div>

              <Accordion defaultValue={["a1"]} className="border-t border-border/60 pt-2">
                <Accordion.Item value="a1">
                  <Accordion.Header>
                    <Accordion.Trigger className="py-2.5 text-xs">
                      {isZh
                        ? "支持点式组合与自定义材质吗？"
                        : "Dotted compound API & custom materials?"}
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Panel className="text-xs text-muted-foreground">
                    {isZh
                      ? "所有复合组件采用 Card.Header / Dialog.Content 点式结构，任意 DOM 可直接通过 useMaterial() 接入玻璃表面。"
                      : "Compound components expose dotted parts and any custom element can adopt glass surfaces via useMaterial()."}
                  </Accordion.Panel>
                </Accordion.Item>
                <Accordion.Item value="a2">
                  <Accordion.Header>
                    <Accordion.Trigger className="py-2.5 text-xs">
                      {isZh ? "是否绑定特定 AI SDK？" : "Locked to a specific AI SDK?"}
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Panel className="text-xs text-muted-foreground">
                    {isZh
                      ? "13 个 Pro 组件完全协议无关，可搭配任意模型网关与 Tool Presets 渲染文件 diff 与终端输出。"
                      : "All 13 Pro components are protocol-agnostic and pair cleanly with any model SDK or Tool Presets."}
                  </Accordion.Panel>
                </Accordion.Item>
              </Accordion>
            </Card>
          </div>
        </div>
      </AtmosphericCanvas>
    </LumenProvider>
  );
}
