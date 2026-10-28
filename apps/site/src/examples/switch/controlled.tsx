import { useState } from "react";
import { Switch } from "@lorelum/lumen-ui/components/switch";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function SwitchControlled() {
  const [notifications, setNotifications] = useState(true);
  return (
    <div className="flex max-w-sm flex-col gap-5">
      <Field orientation="horizontal">
        <Switch
          id="switch-notifications"
          checked={notifications}
          onCheckedChange={setNotifications}
        />
        <Field.Content>
          <Field.Label htmlFor="switch-notifications">任务通知</Field.Label>
          <Field.Description>任务完成或需要确认时提醒我。</Field.Description>
        </Field.Content>
      </Field>
      <Field disabled={!notifications} orientation="horizontal">
        <Switch id="switch-sound" defaultChecked />
        <Field.Content>
          <Field.Label htmlFor="switch-sound">播放提示音</Field.Label>
          <Field.Description>关闭任务通知后，提示音设置暂不可用。</Field.Description>
        </Field.Content>
      </Field>
    </div>
  );
}
