import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";

export default function Password() {
  const [visible, setVisible] = useState(false);
  const id = useId();
  return (
    <Field className="w-full max-w-sm">
      <Field.Label>密码</Field.Label>
      <div className="flex items-center gap-2">
        <Input
          id={id}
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
          aria-controls={id}
          onClick={() => setVisible((current) => !current)}
        >
          {visible ? <EyeOff /> : <Eye />}
        </Button>
      </div>
    </Field>
  );
}
