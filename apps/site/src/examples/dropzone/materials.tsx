import { useState } from "react";
import { Dropzone } from "@lorelum/lumen-ui/components/dropzone";

export default function DropzoneMaterials() {
  const [selected, setSelected] = useState("");
  return (
    <div className="w-full max-w-lg space-y-3">
      <div className="grid gap-4 sm:grid-cols-2">
        {(["balanced", "clear"] as const).map((material) => (
          <Dropzone
            key={material}
            material={material}
            onFilesSelect={([file]) => setSelected(file!.name)}
          >
            <Dropzone.Title>{material === "balanced" ? "Balanced" : "Clear"}</Dropzone.Title>
            <Dropzone.Description>点击选择或拖入文件</Dropzone.Description>
          </Dropzone>
        ))}
      </div>
      {selected && (
        <p className="text-sm text-muted-foreground" role="status">
          已选择：{selected}
        </p>
      )}
    </div>
  );
}
