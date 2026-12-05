import { useState } from "react";
import { getLumenPreset, type LumenPresetId } from "@lorelum/lumen-ui/themes";
import {
  exportLumenCss,
  exportLumenReact,
  type LumenBackground,
  type LumenParameters,
} from "../model/parameters";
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
      radius: presetId === "panel" || presetId === "smoked" ? 28 : 24,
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
  const [copyMode, setCopyMode] = useState<"idle" | "css" | "react" | "failed">("idle");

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
    setCopyMode("idle");
  }

  function selectPreset(id: LumenPresetId) {
    setMaterials((current) => ({ ...current, [selectedTarget]: createDraft(id) }));
    setCopyMode("idle");
  }

  function updateAnimation(patch: Partial<BackgroundSettings>) {
    setAnimation((current) => ({ ...current, ...patch }));
  }

  async function copy(format: "css" | "react" = "css"): Promise<boolean> {
    const target = materialTargets.find((item) => item.id === selectedTarget)!;
    const snippet =
      format === "react"
        ? exportLumenReact(parameters, preset.id)
        : exportLumenCss(parameters, target.selector);
    try {
      await navigator.clipboard.writeText(snippet);
      setCopyMode(format);
      window.setTimeout(() => setCopyMode("idle"), 1800);
      return true;
    } catch {
      setCopyMode("failed");
      return false;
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
      setCopyMode("idle");
    },
    selectPreset,
    animation,
    updateAnimation,
    update,
    background,
    setBackground,
    copyMode,
    copy,
    reset: () => {
      setMaterials((current) => ({ ...current, [selectedTarget]: createDraft(preset.id) }));
      setCopyMode("idle");
    },
  };
}

export type LumenModel = ReturnType<typeof useLumen>;
