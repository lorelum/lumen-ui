import {
  CircularProgress,
  Progress,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@lorelum/lumen-ui/components/progress";

const format = { style: "unit", unit: "megabyte", unitDisplay: "narrow" } as const;
function formatCount(value: number | null) {
  return `${value ?? 0} / 500 条`;
}

export default function ProgressFormat() {
  return (
    <div className="flex w-md max-w-full flex-col gap-8">
      <div className="flex items-center gap-6">
        <Progress value={250} max={500} getAriaValueText={(_, value) => formatCount(value)}>
          <ProgressLabel>导入记录</ProgressLabel>
          <ProgressValue>{(_, value) => formatCount(value)}</ProgressValue>
          <ProgressTrack />
        </Progress>
        <CircularProgress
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
        </CircularProgress>
      </div>
      <div className="flex items-center gap-6">
        <Progress value={128} max={256} format={format} locale="en-US">
          <ProgressLabel>文件下载</ProgressLabel>
          <ProgressValue />
          <ProgressTrack />
        </Progress>
        <CircularProgress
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
