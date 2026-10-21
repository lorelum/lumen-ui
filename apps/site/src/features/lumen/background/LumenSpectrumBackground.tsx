import { useEffect, useRef } from "react";
import type { BackgroundSettings } from "./settings";
import type { SpectrumRenderer } from "./start-spectrum";

export function LumenSpectrumBackground({ settings }: { settings: BackgroundSettings }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<SpectrumRenderer | undefined>(undefined);
  const settingsRef = useRef(settings);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let generation = 0;

    const updateMotion = () => {
      const currentGeneration = ++generation;
      rendererRef.current?.dispose();
      rendererRef.current = undefined;
      if (motion.matches) return;

      void import("./start-spectrum").then(({ startSpectrum }) => {
        if (!disposed && !motion.matches && currentGeneration === generation) {
          rendererRef.current = startSpectrum(canvas, settingsRef.current);
        }
      });
    };

    updateMotion();
    motion.addEventListener("change", updateMotion);
    return () => {
      disposed = true;
      motion.removeEventListener("change", updateMotion);
      rendererRef.current?.dispose();
      rendererRef.current = undefined;
    };
  }, []);

  useEffect(() => {
    settingsRef.current = settings;
    rendererRef.current?.update(settings);
  }, [settings]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 block size-full opacity-0 data-[ready=true]:opacity-100"
    />
  );
}
