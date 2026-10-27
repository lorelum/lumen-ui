import { useState } from "react";
import { Alert } from "@lorelum/lumen-ui/components/alert";
import { Button } from "@lorelum/lumen-ui/components/button";
import { LoaderCircleIcon } from "lucide-react";

export default function AlertComposition() {
  const [savedOpen, setSavedOpen] = useState(true);
  const [connected, setConnected] = useState(false);
  const [synced, setSynced] = useState(false);
  return (
    <div className="grid w-full max-w-2xl gap-4">
      <Alert color="success" open={savedOpen} onOpenChange={setSavedOpen}>
        <Alert.Icon />
        <Alert.Content>
          <Alert.Title>个人资料已更新</Alert.Title>
        </Alert.Content>
        <Alert.Close aria-label="关闭资料更新提示" />
      </Alert>
      {!savedOpen && (
        <Button
          className="justify-self-start"
          variant="clear"
          size="sm"
          color="default"
          onClick={() => setSavedOpen(true)}
        >
          再次显示更新提示
        </Button>
      )}
      <Alert color={connected ? "success" : "danger"}>
        <Alert.Icon />
        <Alert.Content>
          <Alert.Title>{connected ? "连接已恢复" : "无法连接到工作区"}</Alert.Title>
          <Alert.Description>
            {connected ? (
              "现在可以继续编辑与同步内容。"
            ) : (
              <>
                本地修改已保留。恢复连接前，你可以：
                <ul>
                  <li>继续编辑已有文档</li>
                  <li>检查设备的网络连接</li>
                  <li>稍后重新连接工作区</li>
                </ul>
              </>
            )}
          </Alert.Description>
        </Alert.Content>
        <Alert.Actions placement="end">
          <Button
            size="sm"
            color={connected ? "default" : "danger"}
            variant={connected ? "glass" : "solid"}
            onClick={() => setConnected(!connected)}
          >
            {connected ? "断开连接" : "重新连接"}
          </Button>
        </Alert.Actions>
      </Alert>
      <Alert color={synced ? "success" : "primary"}>
        <Alert.Icon>
          {synced ? undefined : <LoaderCircleIcon className="motion-safe:animate-spin" />}
        </Alert.Icon>
        <Alert.Content>
          <Alert.Title>{synced ? "同步完成" : "正在同步文档"}</Alert.Title>
          <Alert.Description>
            {synced ? "所有修改已同步到工作区。" : "你可以继续编辑，同步完成后会更新这里的状态。"}
          </Alert.Description>
        </Alert.Content>
        <Alert.Actions placement="end">
          <Button size="sm" variant="glass" color="default" onClick={() => setSynced(!synced)}>
            {synced ? "再次同步" : "完成同步"}
          </Button>
        </Alert.Actions>
      </Alert>
      <Alert color="warning">
        <Alert.Icon />
        <Alert.Content>
          <Alert.Title>部分成员尚未接受邀请</Alert.Title>
          <Alert.Description>
            他们仍可通过邀请邮件加入工作区。邀请失效后，需要由管理员重新发送。
          </Alert.Description>
        </Alert.Content>
      </Alert>
    </div>
  );
}
