import { Field } from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";

export default function NumberInputs() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <Field validationMode="onBlur">
        <Field.Label>数量</Field.Label>
        <Input type="number" min={1} max={10} step={1} defaultValue="1" />
        <Field.Description>输入 1–10 的整数，离开输入框时校验。</Field.Description>
        <Field.Error match="rangeUnderflow">数量不能小于 1。</Field.Error>
        <Field.Error match="rangeOverflow">数量不能大于 10。</Field.Error>
        <Field.Error match="stepMismatch">请输入整数。</Field.Error>
      </Field>
      <Field validationMode="onBlur">
        <Field.Label>金额</Field.Label>
        <Input type="number" min={0} step={0.01} placeholder="0.00" />
        <Field.Description>允许两位小数；显示格式遵循浏览器，不自动补零。</Field.Description>
        <Field.Error match="rangeUnderflow">金额不能小于 0。</Field.Error>
        <Field.Error match="stepMismatch">最多保留两位小数。</Field.Error>
      </Field>
    </div>
  );
}
