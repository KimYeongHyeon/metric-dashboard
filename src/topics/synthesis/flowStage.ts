import type { SynthesisComparisonState } from "../../types/engine";
import type { SynthesisLayer } from "./FeatureSpacePlot";

export type SynthesisStage = "reference" | "a" | "b" | "compare";

export function synthesisFlowStage(state: SynthesisComparisonState): SynthesisStage {
  if (state.reference.length < 2) return "reference";
  if (state.samplesA.length < 2) return "a";
  if (state.samplesB.length < 2) return "b";
  return "compare";
}

export function synthesisStageLayer(stage: SynthesisStage): SynthesisLayer | undefined {
  if (stage === "reference") return "reference";
  if (stage === "a") return "A";
  if (stage === "b") return "B";
  return undefined;
}

export function synthesisStageStep(stage: SynthesisStage): number {
  if (stage === "reference") return 1;
  if (stage === "a") return 2;
  return 3;
}
