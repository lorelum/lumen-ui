import * as React from "react";
import { Pipette } from "lucide-react";
import { parseColor } from "@react-stately/color";
import { Button, type ButtonProps } from "../button";
import { useColorPicker } from "./context";

type EyeDropperConstructor = new () => { open: () => Promise<{ sRGBHex: string }> };
export type ColorPickerEyeDropperProps = Omit<ButtonProps, "onClick" | "onError"> & {
  onError?: (error: Error) => void;
};
export function ColorPickerEyeDropper({
  children,
  disabled: disabledProp,
  onError,
  ...props
}: ColorPickerEyeDropperProps) {
  const { color, setColor, commitColor, disabled, readOnly } = useColorPicker();
  const [supported, setSupported] = React.useState(false);
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  React.useEffect(() => {
    setSupported("EyeDropper" in window);
  }, []);
  const pick = async () => {
    const NativeEyeDropper = (window as Window & { EyeDropper?: EyeDropperConstructor }).EyeDropper;
    if (!NativeEyeDropper) return;
    setPending(true);
    setError(null);
    try {
      const result = await new NativeEyeDropper().open();
      const next = parseColor(result.sRGBHex).withChannelValue(
        "alpha",
        color.getChannelValue("alpha"),
      );
      setColor(next);
      commitColor(next);
    } catch (caught) {
      if (caught instanceof Error && caught.name !== "AbortError") {
        setError("取色失败，请重试。");
        onError?.(caught);
      }
    } finally {
      setPending(false);
    }
  };
  return (
    <div className="grid gap-1.5">
      <Button
        variant="glass"
        color="default"
        size="sm"
        {...props}
        disabled={disabledProp || disabled || readOnly || !supported || pending}
        onClick={pick}
      >
        <Pipette data-icon="inline-start" />
        {children ?? (pending ? "正在取色…" : "屏幕取色")}
      </Button>
      {(!supported || error) && (
        <span role="status" className="text-xs text-muted-foreground">
          {error ?? "此浏览器不支持屏幕取色，请使用颜色平面或输入值。"}
        </span>
      )}
    </div>
  );
}
