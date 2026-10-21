import { useState } from "react";
import { exportLumenCss, type LumenParameters, type LumenBackground } from "../model/parameters";
import { getLumenPreset, type LumenPresetId } from "@lorelum/lumen-ui/themes";
import { materialTargets, type MaterialTargetId } from "../model/examples";
import { defaultBackgroundSettings, type BackgroundSettings } from "../background/settings";

interface MaterialDraft {
  presetId: LumenPresetId;
  parameters: LumenParameters;
}
function createDraft(presetId: LumenPresetId): MaterialDraft {
  return {
    presetId,
    parameters: {
      ...getLumenPreset(presetId).parameters,
      radius: presetId === "panel" || presetId === "smoked" ? 32 : 26,
    },
  };
}

export function useLumen() {
  const [selectedTarget, selectTarget] = useState<MaterialTargetId>("panel");
  const [materials, setMaterials] = useState<Record<MaterialTargetId, MaterialDraft>>(() => ({
    button: createDraft("balanced"),
    panel: createDraft("panel"),
    notice: createDraft("smoked"),
  }));
  const [animation, setAnimation] = useState<BackgroundSettings>(defaultBackgroundSettings);
  const [background, setBackground] = useState<LumenBackground>("spectrum");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const draft = materials[selectedTarget];
  const parameters = draft.parameters;
  const preset = getLumenPreset(draft.presetId);
  const modified = Object.entries(createDraft(draft.presetId).parameters).some(
    ([key, value]) => parameters[key as keyof LumenParameters] !== value,
  );

  function update<K extends keyof LumenParameters>(key: K, value: LumenParameters[K]) {
    setMaterials((current) => ({
      ...current,
      [selectedTarget]: {
        ...current[selectedTarget],
        parameters: { ...current[selectedTarget].parameters, [key]: value },
      },
    }));
    setCopyStatus("idle");
  }

  function selectPreset(id: LumenPresetId) {
    setMaterials((current) => ({ ...current, [selectedTarget]: createDraft(id) }));
    setCopyStatus("idle");
  }

  function updateAnimation(patch: Partial<BackgroundSettings>) {
    setAnimation((current) => ({ ...current, ...patch }));
  }

  async function copy() {
    const target = materialTargets.find((item) => item.id === selectedTarget)!;
    try {
      await navigator.clipboard.writeText(exportLumenCss(parameters, target.selector));
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }

  return {
    parameters,
    preset,
    modified,
    materials,
    selectedTarget,
    selectTarget: (id: MaterialTargetId) => {
      selectTarget(id);
      setCopyStatus("idle");
    },
    selectPreset,
    animation,
    updateAnimation,
    update,
    background,
    setBackground,
    copyStatus,
    copy,
    reset: () => {
      setMaterials((current) => ({ ...current, [selectedTarget]: createDraft(preset.id) }));
      setCopyStatus("idle");
    },
  };
}
export type LumenModel = ReturnType<typeof useLumen>;
