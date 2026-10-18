import { RotateCcw } from "lucide-react";
import { colorSchemes, radiusOptions, themePresets } from "@lorelum/theme";
import { Button } from "@lorelum/lum-ui/components/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "@lorelum/lum-ui/components/select";
import { FieldGroup, Field, FieldLabel } from "@lorelum/lum-ui/components/field";
import { useAppearance } from "./appearance-context";
import { usePreviewPortal, PreviewSurface } from "./PreviewSurface";
function Controls() {
  const { settings, update, reset } = useAppearance();
  const portal = usePreviewPortal();
  return (
    <div className="appearance-controls">
      <FieldGroup className="appearance-fields">
        <Field>
          <FieldLabel>模式</FieldLabel>
          <Select
            items={[
              { value: "light", label: "亮色" },
              { value: "dark", label: "暗色" },
            ]}
            value={settings.mode}
            onValueChange={(value) => {
              if (value === "light" || value === "dark") update({ mode: value });
            }}
          >
            <SelectTrigger aria-label="预览模式">
              <SelectValue />
            </SelectTrigger>
            <SelectContent portalContainer={portal} alignItemWithTrigger={false}>
              <SelectGroup>
                <SelectItem value="light">亮色</SelectItem>
                <SelectItem value="dark">暗色</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <FieldLabel>主题预设</FieldLabel>
          <Select
            items={themePresets.map((t) => ({ value: t.id, label: t.name }))}
            value={settings.preset}
          >
            <SelectTrigger aria-label="主题预设">
              <SelectValue />
            </SelectTrigger>
            <SelectContent portalContainer={portal} alignItemWithTrigger={false}>
              <SelectGroup>
                <SelectItem value="linen">Linen</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <FieldLabel>颜色方案</FieldLabel>
          <Select
            items={colorSchemes.map((c) => ({ value: c.id, label: c.name }))}
            value={settings.color}
            onValueChange={(value) => {
              const c = colorSchemes.find((c) => c.id === value);
              if (c) update({ color: c.id });
            }}
          >
            <SelectTrigger aria-label="颜色方案">
              <SelectValue />
            </SelectTrigger>
            <SelectContent portalContainer={portal} alignItemWithTrigger={false}>
              <SelectGroup>
                {colorSchemes.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    <span className="size-2 rounded-full" style={{ backgroundColor: c.color }} />
                    {c.name}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <FieldLabel>圆角</FieldLabel>
          <Select
            items={radiusOptions.map((r) => ({
              value: String(r),
              label: `${r}px${r === 16 ? " · 默认" : ""}`,
            }))}
            value={String(settings.radius)}
            onValueChange={(value) => {
              const r = radiusOptions.find((r) => String(r) === value);
              if (r) update({ radius: r });
            }}
          >
            <SelectTrigger aria-label="圆角大小">
              <SelectValue />
            </SelectTrigger>
            <SelectContent portalContainer={portal} alignItemWithTrigger={false}>
              <SelectGroup>
                {radiusOptions.map((r) => (
                  <SelectItem key={r} value={String(r)}>
                    {r}px{r === 16 ? " · 默认" : ""}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
      </FieldGroup>
      <Button variant="ghost" size="sm" onClick={reset}>
        <RotateCcw data-icon="inline-start" />
        重置外观
      </Button>
    </div>
  );
}
export function AppearanceControls() {
  return (
    <PreviewSurface className="controls-surface">
      <Controls />
    </PreviewSurface>
  );
}
