import { clock, effect, frame, frameLoop, init, sampler, surface, texture } from "vgpu";
import type { FrameLoopHandle } from "vgpu";
import spectrumShader from "./spectrum.wgsl";
import spectrumUrl from "../assets/tahoe-flow.svg";
import type { BackgroundSettings } from "./settings";

const MAX_PIXELS = 1_500_000;
const MAX_DPR = 1.25;

function renderSize(canvas: HTMLCanvasElement): [number, number] {
  const { width, height } = canvas.getBoundingClientRect();
  const dpr = Math.min(
    window.devicePixelRatio || 1,
    MAX_DPR,
    Math.sqrt(MAX_PIXELS / Math.max(1, width * height)),
  );
  return [Math.max(1, Math.floor(width * dpr)), Math.max(1, Math.floor(height * dpr))];
}

export interface SpectrumRenderer {
  dispose(): void;
  update(settings: BackgroundSettings): void;
}

/** Owns one canvas, one uploaded color field, and one capped ambient render loop. */
export function startSpectrum(
  canvas: HTMLCanvasElement,
  initialSettings: BackgroundSettings,
): SpectrumRenderer {
  let disposed = false;
  let settings = initialSettings;
  let gpu: Awaited<ReturnType<typeof init>> | undefined;
  let loop: FrameLoopHandle | undefined;
  let observer: ResizeObserver | undefined;
  let releaseResources: (() => void) | undefined;
  let onVisibility: (() => void) | undefined;
  let applySettings: (() => void) | undefined;

  const stop = () => {
    disposed = true;
    loop?.stop();
    loop = undefined;
    observer?.disconnect();
    if (onVisibility) document.removeEventListener("visibilitychange", onVisibility);
    releaseResources?.();
    releaseResources = undefined;
    gpu?.dispose();
    gpu = undefined;
    applySettings = undefined;
    delete canvas.dataset.ready;
  };

  void (async () => {
    if (!navigator.gpu) return;

    try {
      gpu = await init({ powerPreference: "low-power" });
      if (disposed) {
        gpu.dispose();
        gpu = undefined;
        return;
      }
      const context = gpu;
      const image = new Image();
      image.src = spectrumUrl;
      await image.decode();
      if (disposed) return;

      // Rasterize the authored vector once; animation only samples the GPU texture.
      const raster = new OffscreenCanvas(image.naturalWidth, image.naturalHeight);
      const rasterContext = raster.getContext("2d");
      if (!rasterContext) throw new Error("Unable to rasterize the spectrum background.");
      rasterContext.drawImage(image, 0, 0);
      const bitmap = await createImageBitmap(raster);
      if (disposed) {
        bitmap.close();
        return;
      }

      let colorField: ReturnType<typeof texture>;
      try {
        colorField = texture(context, {
          kind: "2d",
          size: [bitmap.width, bitmap.height],
          format: "rgba8unorm",
          usage: ["texture_binding", "copy_dst", "render_attachment"],
          label: "lumen-spectrum-color-field",
        });
        context.gpu.queue.copyExternalImageToTexture(
          { source: bitmap },
          { texture: colorField.gpu },
          [bitmap.width, bitmap.height],
        );
      } finally {
        bitmap.close();
      }

      const canvasSurface = surface(context, canvas, {
        autoResize: false,
        size: renderSize(canvas),
        alphaMode: "opaque",
        label: "lumen-spectrum",
      });
      const flow = effect(context, spectrumShader, {
        label: "lumen-spectrum-flow",
        set: {
          colorField,
          fieldSampler: sampler(context, {
            minFilter: "linear",
            magFilter: "linear",
            addressModeU: "clamp-to-edge",
            addressModeV: "clamp-to-edge",
          }),
          params: {
            time: 0,
            aspect: canvasSurface.size[0] / canvasSurface.size[1],
            amplitude: settings.amplitude,
          },
        },
      });
      releaseResources = () => {
        flow.dispose();
        canvasSurface.dispose();
      };

      await flow.compile(canvasSurface);
      if (disposed) return;

      const drawOnce = () => frame(context, (current) => current.pass(canvasSurface, flow));
      drawOnce();
      await context.settled();
      if (disposed) return;
      canvas.dataset.ready = "true";

      observer = new ResizeObserver(() => {
        const size = renderSize(canvas);
        canvasSurface.resize(size);
        flow.set({ params: { aspect: size[0] / size[1] } });
        if (!document.hidden) drawOnce();
      });
      observer.observe(canvas);

      const time = clock(context);
      let elapsed = 0;
      const syncLoop = () => {
        if (document.hidden || !settings.playing || settings.amplitude === 0) {
          loop?.stop();
          loop = undefined;
          return;
        }
        if (loop) return;
        loop = frameLoop(
          context,
          (current) => {
            elapsed += Math.min(time.deltaTime, 0.1) * settings.speed;
            flow.set({ params: { time: elapsed } });
            current.pass(canvasSurface, flow);
          },
          { fps: 30 },
        );
      };
      applySettings = () => {
        flow.set({ params: { amplitude: settings.amplitude } });
        syncLoop();
        if (!loop && !document.hidden) drawOnce();
      };
      onVisibility = syncLoop;
      document.addEventListener("visibilitychange", onVisibility);
      applySettings();

      void context.lost.then(() => {
        if (!disposed) stop();
      });
    } catch (error) {
      if (!disposed) {
        console.warn("[Lumen] WebGPU background unavailable; using the static color field.", error);
        stop();
      }
    }
  })();

  return {
    dispose: stop,
    update(next) {
      if (disposed) return;
      settings = next;
      applySettings?.();
    },
  };
}
