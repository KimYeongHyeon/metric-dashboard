import { riskMetricValues } from "../../engine/metrics/riskPrediction";
import type { MetricRow } from "../../components/metrics/types";
import type { RiskPredictionState } from "../../types/engine";

export function riskComparisonRows(
  state: RiskPredictionState,
): MetricRow[] {
  const a = riskMetricValues(state, "A");
  const b = riskMetricValues(state, "B");
  return [
    {
      key: "risk-c-index",
      label: "C-index",
      a: a.cIndex,
      b: b.cIndex,
      higherIsBetter: true,
      decimals: 3,
    },
    {
      key: "risk-time-auc",
      label: `AUC @ ${state.horizon}y`,
      a: a.aucAtHorizon,
      b: b.aucAtHorizon,
      higherIsBetter: true,
      decimals: 3,
    },
    {
      key: "risk-calibration",
      label: "Calibration gap",
      a: a.calibrationGap,
      b: b.calibrationGap,
      higherIsBetter: false,
      decimals: 3,
    },
    {
      key: "risk-brier",
      label: "Brier score",
      a: a.brier,
      b: b.brier,
      higherIsBetter: false,
      decimals: 3,
    },
    {
      key: "risk-ibs",
      label: "Integrated Brier score",
      a: a.integratedBrier,
      b: b.integratedBrier,
      higherIsBetter: false,
      decimals: 3,
    },
    {
      key: "risk-net-benefit",
      label: `Net benefit @ ${state.threshold.toFixed(2)}`,
      a: a.netBenefit,
      b: b.netBenefit,
      higherIsBetter: true,
      decimals: 3,
    },
  ];
}
