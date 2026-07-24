import type { MetricRow } from "../../components/metrics/types";
import {
  readerConditionMetrics,
} from "../../engine/metrics/readerStudy";
import type { ReaderStudyState } from "../../types/engine";

export function readerStudyComparisonRows(state: ReaderStudyState): MetricRow[] {
  const unaided = readerConditionMetrics(state, "unaided");
  const assisted = readerConditionMetrics(state, "assisted");
  return [
    {
      key: "readerSensitivity",
      label: "Sensitivity",
      a: unaided.sensitivity,
      b: assisted.sensitivity,
      higherIsBetter: true,
    },
    {
      key: "readerSpecificity",
      label: "Specificity",
      a: unaided.specificity,
      b: assisted.specificity,
      higherIsBetter: true,
    },
    {
      key: "readerAccuracy",
      label: "Accuracy",
      a: unaided.accuracy,
      b: assisted.accuracy,
      higherIsBetter: true,
    },
    {
      key: "readerTime",
      label: "Mean reading time",
      a: unaided.meanTimeSec,
      b: assisted.meanTimeSec,
      unit: "s",
      higherIsBetter: false,
      decimals: 1,
    },
    {
      key: "readerWorkload",
      label: "Mean workload (0–100)",
      a: unaided.meanWorkload,
      b: assisted.meanWorkload,
      higherIsBetter: false,
      decimals: 1,
    },
  ];
}
