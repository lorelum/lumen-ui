import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";

export default function InputBehaviors() {
  const [visible, setVisible] = useState(false);
  const passwordId = useId();
  return (
    <div className="grid w-full max-w-xl items-start gap-6 sm:grid-cols-2">
      <Field validationMode="onBlur">
        <Field.Label>数量</Field.Label>
        <Input type="number" min={1} max={10} step={1} defaultValue="1" />
        <Field.Description>1–10 的整数，离开输入框后校验。</Field.Description>
        <Field.Error match="rangeUnderflow">数量不能小于 1。</Field.Error>
        <Field.Error match="rangeOverflow">数量不能大于 10。</Field.Error>
        <Field.Error match="stepMismatch">请输入整数。</Field.Error>
      </Field>
      <Field>
        <Field.Label>密码</Field.Label>
        <div className="flex items-center gap-2">
          <Input
            id={passwordId}
            type={visible ? "text" : "password"}
            autoComplete="current-password"
            placeholder="输入密码"
          />
          <Button
            type="button"
            variant="glass"
            color="default"
            size="icon"
            aria-label={visible ? "隐藏密码" : "显示密码"}
            aria-controls={passwordId}
            onClick={() => setVisible((current) => !current)}
          >
            {visible ? <EyeOff /> : <Eye />}
          </Button>
        </div>
      </Field>
    </div>
  );
}
