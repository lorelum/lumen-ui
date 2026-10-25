import { CircularProgress, Progress } from "@lorelum/lumen-ui/components/progress";

export default function BasicProgress() {
  return (
    <div className="flex w-md max-w-full items-center gap-6">
      <Progress value={60} aria-label="导入进度" />
      <CircularProgress value={60} showValue aria-label="导入进度" />
    </div>
  );
}
