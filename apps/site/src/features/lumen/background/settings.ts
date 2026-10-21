export interface BackgroundSettings {
  playing: boolean;
  speed: number;
  amplitude: number;
}

export const defaultBackgroundSettings: BackgroundSettings = {
  playing: true,
  speed: 1,
  amplitude: 1,
};
