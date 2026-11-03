import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { PageHeader } from "@lorelum/lumen-ui/pro/page-header";

export default function PageHeaderBasic() {
  const [following, setFollowing] = useState(false);
  return (
    <PageHeader className="w-full max-w-2xl">
      <PageHeader.Content>
        <PageHeader.Title>项目文档</PageHeader.Title>
      </PageHeader.Content>
      <PageHeader.Actions>
        <Button
          size="sm"
          variant="flat"
          color="default"
          aria-pressed={following}
          onClick={() => setFollowing(!following)}
        >
          {following ? "已关注" : "关注"}
        </Button>
      </PageHeader.Actions>
    </PageHeader>
  );
}
