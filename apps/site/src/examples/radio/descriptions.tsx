import { Radio } from "@lorelum/lumen-ui/components/radio";
import { Label } from "@lorelum/lumen-ui/components/label";

export default function RadioDescriptions() {
  return (
    <Radio.Group defaultValue="summary" aria-label="邮件内容">
      <div className="flex flex-col gap-1">
        <Label>
          <Radio value="summary" aria-describedby="radio-summary-description" />
          摘要
        </Label>
        <p id="radio-summary-description" className="pl-7 text-sm text-muted-foreground">
          只发送重要更新，适合快速浏览。
        </p>
      </div>
      <div className="flex flex-col gap-1">
        <Label>
          <Radio value="full" aria-describedby="radio-full-description" />
          完整内容
        </Label>
        <p id="radio-full-description" className="pl-7 text-sm text-muted-foreground">
          包含每次变更的详细说明。
        </p>
      </div>
    </Radio.Group>
  );
}
