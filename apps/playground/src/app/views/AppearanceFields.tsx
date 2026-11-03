import { RotateCcw } from "lucide-react";
import {
  colorSchemes,
  radiusOptions,
  themePresets,
  type AppearanceSettings,
} from "@lorelum/lumen-ui-theme";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Select } from "@lorelum/lumen-ui/components/select";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Switch } from "@lorelum/lumen-ui/components/switch";

interface AppearanceFieldsProps {
  settings: AppearanceSettings;
  onChange: (value: Partial<AppearanceSettings>) => void;
  onReset: () => void;
  portalContainer?: HTMLElement | null;
}

/** 独立 demo 与站点预览共用的受控外观字段。 */
export function AppearanceFields({
  settings,
  onChange,
  onReset,
  portalContainer,
}: AppearanceFieldsProps) {
  return (
    <div className="flex w-full flex-wrap items-end gap-5">
      <Field.Group className="grid min-w-0 flex-1 grid-cols-2 gap-4 min-[1100px]:grid-cols-4">
        <Field>
          <Field.Label>模式</Field.Label>
          <Select
            items={[
              { value: "light", label: "亮色" },
              { value: "dark", label: "暗色" },
            ]}
            value={settings.mode}
            onValueChange={(mode) => {
              if (mode === "light" || mode === "dark") onChange({ mode });
            }}
          >
            <Select.Trigger className="w-full" aria-label="预览模式">
              <Select.Value />
            </Select.Trigger>
            <Select.Content portalContainer={portalContainer}>
              <Select.Item value="light">亮色</Select.Item>
              <Select.Item value="dark">暗色</Select.Item>
            </Select.Content>
          </Select>
        </Field>
        <Field>
          <Field.Label>主题预设</Field.Label>
          <Select
            items={themePresets.map((preset) => ({ value: preset.id, label: preset.name }))}
            value={settings.preset}
            onValueChange={(value) => {
              const preset = themePresets.find((item) => item.id === value);
              if (preset) onChange({ preset: preset.id });
            }}
          >
            <Select.Trigger className="w-full" aria-label="主题预设">
              <Select.Value />
            </Select.Trigger>
            <Select.Content portalContainer={portalContainer}>
              <Select.Item value="linen">Linen</Select.Item>
            </Select.Content>
          </Select>
        </Field>
        <Field>
          <Field.Label>颜色方案</Field.Label>
          <Select
            items={colorSchemes.map((color) => ({ value: color.id, label: color.name }))}
            value={settings.color}
            onValueChange={(value) => {
              const color = colorSchemes.find((item) => item.id === value);
              if (color) onChange({ color: color.id });
            }}
          >
            <Select.Trigger className="w-full" aria-label="颜色方案">
              <Select.Value />
            </Select.Trigger>
            <Select.Content portalContainer={portalContainer}>
              {colorSchemes.map((color) => (
                <Select.Item key={color.id} value={color.id}>
                  <span className="size-2 rounded-full" style={{ backgroundColor: color.color }} />
                  {color.name}
                </Select.Item>
              ))}
            </Select.Content>
          </Select>
        </Field>
        <Field>
          <Field.Label>圆角</Field.Label>
          <Select
            items={radiusOptions.map((radius) => ({ value: String(radius), label: `${radius}px` }))}
            value={String(settings.radius)}
            onValueChange={(value) => {
              const radius = radiusOptions.find((item) => String(item) === value);
              if (radius) onChange({ radius });
            }}
          >
            <Select.Trigger className="w-full" aria-label="圆角大小">
              <Select.Value />
            </Select.Trigger>
            <Select.Content portalContainer={portalContainer}>
              {radiusOptions.map((radius) => (
                <Select.Item key={radius} value={String(radius)}>
                  {radius}px
                </Select.Item>
              ))}
            </Select.Content>
          </Select>
        </Field>
      </Field.Group>
      <Field className="shrink-0">
        <Field.Label>动作手形</Field.Label>
        <Switch
          checked={settings.pointer}
          onCheckedChange={(pointer) => onChange({ pointer })}
          aria-label="动作区域显示手形"
        />
      </Field>
      <Button variant="clear" color="default" size="sm" onClick={onReset}>
        <RotateCcw data-icon="inline-start" />
        重置外观
      </Button>
    </div>
  );
}
