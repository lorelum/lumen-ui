import { useState } from "react";
import landscape from "../../features/lumen/assets/tahoe-flow.svg";
import { Image, type ImageProps } from "@lorelum/lumen-ui/components/image";
import { Select } from "@lorelum/lumen-ui/components/select";

export default function ImageAppearance() {
  const [radius, setRadius] = useState<ImageProps["radius"]>("xl");
  const [position, setPosition] = useState("50% 50%");
  return (
    <div className="flex max-w-sm flex-col items-center gap-4">
      <div className="flex flex-wrap gap-3">
        <Select value={radius} onValueChange={(value) => value && setRadius(value)}>
          <Select.Trigger aria-label="图片圆角">
            <Select.Value />
          </Select.Trigger>
          <Select.Content>
            {(["none", "sm", "md", "lg", "xl", "full"] as const).map((value) => (
              <Select.Item key={value} value={value}>
                {value[0].toUpperCase() + value.slice(1)}
              </Select.Item>
            ))}
          </Select.Content>
        </Select>
        <Select value={position} onValueChange={(value) => value && setPosition(value)}>
          <Select.Trigger aria-label="裁切位置">
            <Select.Value />
          </Select.Trigger>
          <Select.Content>
            <Select.Item value="50% 0%">Top</Select.Item>
            <Select.Item value="50% 50%">Center</Select.Item>
            <Select.Item value="50% 100%">Bottom</Select.Item>
          </Select.Content>
        </Select>
      </div>
      <Image
        src={landscape}
        alt="湖面与山脊"
        width={320}
        height={240}
        aspectRatio="3 / 1"
        radius={radius}
        objectPosition={position}
      />
    </div>
  );
}
