import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Tooltip } from "@lorelum/lumen-ui/components/tooltip";

export default function TooltipProviderExample() {
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);

  return (
    <Tooltip.Provider delay={350} closeDelay={80} timeout={150}>
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-1" role="group" aria-label="文本格式">
          <Tooltip>
            <Tooltip.Trigger
              render={
                <Button
                  variant="clear"
                  color="default"
                  size="icon-sm"
                  aria-label="粗体"
                  aria-pressed={bold}
                />
              }
              onClick={() => setBold((current) => !current)}
            >
              B
            </Tooltip.Trigger>
            <Tooltip.Content>切换粗体</Tooltip.Content>
          </Tooltip>
          <Tooltip>
            <Tooltip.Trigger
              render={
                <Button
                  variant="clear"
                  color="default"
                  size="icon-sm"
                  aria-label="斜体"
                  aria-pressed={italic}
                />
              }
              onClick={() => setItalic((current) => !current)}
            >
              I
            </Tooltip.Trigger>
            <Tooltip.Content>切换斜体</Tooltip.Content>
          </Tooltip>
        </div>
        <p
          className="m-0 text-sm"
          style={{ fontWeight: bold ? 700 : 400, fontStyle: italic ? "italic" : "normal" }}
        >
          这段文字支持粗体和斜体。
        </p>
      </div>
    </Tooltip.Provider>
  );
}
