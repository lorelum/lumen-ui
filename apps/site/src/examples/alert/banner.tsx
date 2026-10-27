import { useState } from "react";
import { Alert } from "@lorelum/lumen-ui/components/alert";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function AlertBanner() {
  const [details, setDetails] = useState(false);
  return (
    <div className="w-full max-w-2xl">
      <Alert banner size="sm" color="warning">
        <Alert.Icon />
        <Alert.Content>
          <Alert.Title>工作区处于只读模式</Alert.Title>
          {details && (
            <Alert.Description>管理员正在升级工作区，已有内容可以正常查看。</Alert.Description>
          )}
        </Alert.Content>
        <Alert.Actions placement="end">
          <Button
            size="xs"
            variant="clear"
            color="default"
            aria-expanded={details}
            onClick={() => setDetails(!details)}
          >
            {details ? "收起说明" : "查看原因"}
          </Button>
        </Alert.Actions>
      </Alert>
    </div>
  );
}
