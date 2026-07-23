import type { EngineState, SynthesisComparisonState } from "../../types/engine";
import { cloneSynthesisState, SYNTH_PRESETS } from "./presets";

const GRID = { width: 1, height: 1, spacingMm: [1, 1] as [number, number] };
const POLICY = { emptyDice: "one" as const, emptyDistance: "undefined" as const };

export function synthesisEngineState(synthesis: SynthesisComparisonState): EngineState {
  return {
    grid: GRID,
    gt: [],
    predictions: [],
    synthesis: cloneSynthesisState(synthesis),
    policy: POLICY,
  };
}

export function presetState(id: string): EngineState {
  const preset = SYNTH_PRESETS.find((candidate) => candidate.id === id);
  if (!preset) throw new TypeError(`Unknown synthesis preset: ${id}`);
  return synthesisEngineState(preset.state);
}
