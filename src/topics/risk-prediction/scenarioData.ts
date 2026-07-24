import type {
  EngineState,
  RiskPredictionCase,
  RiskPredictionState,
} from "../../types/engine";

const GRID = {
  width: 256,
  height: 160,
  spacingMm: [1, 1] as [number, number],
};

const POLICY = {
  emptyDice: "one" as const,
  emptyDistance: "undefined" as const,
};

export function riskEngineState(
  cases: readonly RiskPredictionCase[],
  horizon = 5,
  threshold = 0.3,
): EngineState {
  return {
    grid: GRID,
    gt: [],
    predictions: [
      { id: "A", shapes: [] },
      { id: "B", shapes: [] },
    ],
    riskPrediction: { cases, horizon, threshold },
    policy: POLICY,
  };
}

export function cloneRiskState(
  state: RiskPredictionState,
): RiskPredictionState {
  return {
    ...state,
    cases: state.cases.map((case_) => ({ ...case_ })),
  };
}

export function emptyRiskState(): RiskPredictionState {
  return { cases: [], horizon: 5, threshold: 0.3 };
}
