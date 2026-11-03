import type { DemoSource, DemoArtifact } from "./scenarios";
export type AgentInspection =
  | { type: "source"; source: DemoSource }
  | { type: "artifact"; artifact: DemoArtifact };
