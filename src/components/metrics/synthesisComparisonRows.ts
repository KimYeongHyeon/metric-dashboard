import {
  frechetFeatureDistance,
  generativePrecisionRecall,
  kernelInceptionDistance,
} from "../../engine/metrics/synthesis";
import type { SynthesisComparisonState, Vec2 } from "../../types/engine";
import type { MetricRow } from "./types";

interface SynthesisMetricValues {
  fid: number;
  kid: number;
  generativePrecision: number;
  generativeRecall: number;
}

function comparisonDecimals(a: number, b: number): number {
  if (a === b || !Number.isFinite(a) || !Number.isFinite(b)) return 2;
  for (let decimals = 2; decimals <= 6; decimals += 1) {
    if (a.toFixed(decimals) !== b.toFixed(decimals)) return decimals;
  }
  return 6;
}

function comparisonRow(
  key: string,
  label: string,
  a: number,
  b: number,
  higherIsBetter: boolean,
): MetricRow {
  const decimals = comparisonDecimals(a, b);
  const visuallyEqual =
    Number.isFinite(a) &&
    Number.isFinite(b) &&
    a.toFixed(decimals) === b.toFixed(decimals);
  const displayed = visuallyEqual ? Number(a.toFixed(decimals)) : undefined;
  return {
    key,
    label,
    a: displayed ?? a,
    b: displayed ?? b,
    higherIsBetter,
    decimals,
  };
}

export function synthesisMetricValues(
  reference: readonly Vec2[],
  generated: readonly Vec2[],
  k: number,
): SynthesisMetricValues {
  const support = generativePrecisionRecall(reference, generated, k);
  return {
    fid: frechetFeatureDistance(reference, generated),
    kid: kernelInceptionDistance(reference, generated),
    generativePrecision: support.precision,
    generativeRecall: support.recall,
  };
}

export function synthesisComparisonRows(state: SynthesisComparisonState): MetricRow[] {
  const a = synthesisMetricValues(state.reference, state.samplesA, state.k);
  const b = synthesisMetricValues(state.reference, state.samplesB, state.k);
  return [
    comparisonRow("fid", "FID", a.fid, b.fid, false),
    comparisonRow("kid", "KID", a.kid, b.kid, false),
    comparisonRow(
      "generativePrecision",
      "Generative Precision",
      a.generativePrecision,
      b.generativePrecision,
      true,
    ),
    comparisonRow(
      "generativeRecall",
      "Generative Recall",
      a.generativeRecall,
      b.generativeRecall,
      true,
    ),
  ];
}
