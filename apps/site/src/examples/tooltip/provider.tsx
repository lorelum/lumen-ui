import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Tooltip } from "@lorelum/lumen-ui/components/tooltip";

export default function TooltipProviderExample() {
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);

  return (
    <Tooltip.Provider delay={350} closeDelay={80} timeout={150}>
      <div className="flex flex-col items-center gap-4">
        <Tooltip<string>>
          {({ payload }) => (
            <>
              <div className="flex items-center gap-1" role="group" aria-label="文本格式">
                <Tooltip.Trigger
                  payload="切换粗体"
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
                <Tooltip.Trigger
                  payload="切换斜体"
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
              </div>
              <Tooltip.Content>{payload}</Tooltip.Content>
            </>
          )}
        </Tooltip>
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
