import { Progress } from "@lorelum/lumen-ui/components/progress";

const format = { style: "unit", unit: "megabyte", unitDisplay: "narrow" } as const;
function formatCount(value: number | null) {
  return `${value ?? 0} / 500 条`;
}

export default function ProgressFormat() {
  return (
    <div className="flex w-md max-w-full flex-col gap-8">
      <div className="flex items-center gap-6">
        <Progress value={250} max={500} getAriaValueText={(_, value) => formatCount(value)}>
          <Progress.Label>导入记录</Progress.Label>
          <Progress.Value>{(_, value) => formatCount(value)}</Progress.Value>
          <Progress.Track />
        </Progress>
        <Progress.Circular
          value={250}
          max={500}
          size="lg"
          aria-label="导入记录"
          getAriaValueText={(_, value) => formatCount(value)}
        >
          {(_, value) => (
            <span className="flex flex-col items-center">
              <span>{value}</span>
              <span className="text-xs">/ 500 条</span>
            </span>
          )}
        </Progress.Circular>
      </div>
      <div className="flex items-center gap-6">
        <Progress value={128} max={256} format={format} locale="en-US">
          <Progress.Label>文件下载</Progress.Label>
          <Progress.Value />
          <Progress.Track />
        </Progress>
        <Progress.Circular
          value={128}
          max={256}
          format={format}
          locale="en-US"
          size="lg"
          showValue
          aria-label="文件下载"
        />
      </div>
    </div>
  );
}
