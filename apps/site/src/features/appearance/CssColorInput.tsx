import { useEffect, useRef, useState, type ComponentProps } from "react";
import { useLumenTheme } from "@lorelum/lumen-ui/themes";
import { useAppearance } from "./appearance-context";

/** 原生颜色选择器显示浏览器解析后的 sRGB 值，保留原始 CSS 表达式直到用户修改。 */
export function CssColorInput({
  value,
  onValueChange,
  ...props
}: Omit<ComponentProps<"input">, "type" | "value" | "onChange" | "onInput" | "style"> & {
  value: string;
  onValueChange: (value: string) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [hex, setHex] = useState("#000000");
  const { mode, theme } = useLumenTheme();
  const { settings } = useAppearance();
  useEffect(() => {
    const input = ref.current;
    if (!input) return;
    const canvas = input.ownerDocument.createElement("canvas");
    canvas.width = canvas.height = 1;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.fillStyle = getComputedStyle(input).color;
    context.fillRect(0, 0, 1, 1);
    const channels = context.getImageData(0, 0, 1, 1).data;
    setHex(
      `#${Array.from(channels.slice(0, 3), (channel) => channel.toString(16).padStart(2, "0")).join("")}`,
    );
  }, [value, mode, theme, settings.color]);
  return (
    <input
      {...props}
      ref={ref}
      type="color"
      value={hex}
      style={{ color: value }}
      onInput={(event) => onValueChange(event.currentTarget.value)}
    />
  );
}
