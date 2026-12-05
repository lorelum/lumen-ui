import {
  createContext,
  useContext,
  type ComponentType,
  type CSSProperties,
  type ReactNode,
} from "react";

export type ChartConfig = Record<
  string,
  {
    label?: ReactNode;
    icon?: ComponentType;
  } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<"light" | "dark", string> }
  )
>;

export const ChartContext = createContext<{ config: ChartConfig; colors: CSSProperties } | null>(
  null,
);

export function useChart() {
  const context = useContext(ChartContext);
  if (!context) throw new Error("Chart parts must be used inside Chart.");
  return context;
}

/** Recharts 将系列信息和原始数据行分开提供。 */
export function getPayloadValue(payload: unknown, key: string): unknown {
  if (typeof payload !== "object" || payload === null) return undefined;
  const direct = key in payload ? payload[key as keyof typeof payload] : undefined;
  const record = "payload" in payload ? payload.payload : undefined;
  return (
    direct ??
    (typeof record === "object" && record !== null && key in record
      ? record[key as keyof typeof record]
      : undefined)
  );
}

/** 饼图按行名找配置，笛卡尔图按系列 dataKey 找配置。 */
export function getPayloadKey(config: ChartConfig, payload: unknown, key: string): string {
  const value = getPayloadValue(payload, key);
  return typeof value === "string" && value in config ? value : key;
}
