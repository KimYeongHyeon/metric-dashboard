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
    {
      key: "fid",
      label: "FID",
      a: a.fid,
      b: b.fid,
      higherIsBetter: false,
      decimals: comparisonDecimals(a.fid, b.fid),
    },
    {
      key: "kid",
      label: "KID",
      a: a.kid,
      b: b.kid,
      higherIsBetter: false,
      decimals: comparisonDecimals(a.kid, b.kid),
    },
    {
      key: "generativePrecision",
      label: "Generative Precision",
      a: a.generativePrecision,
      b: b.generativePrecision,
      higherIsBetter: true,
      decimals: comparisonDecimals(a.generativePrecision, b.generativePrecision),
    },
    {
      key: "generativeRecall",
      label: "Generative Recall",
      a: a.generativeRecall,
      b: b.generativeRecall,
      higherIsBetter: true,
      decimals: comparisonDecimals(a.generativeRecall, b.generativeRecall),
    },
  ];
}
