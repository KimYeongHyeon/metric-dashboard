import type { MetricRow } from "../../components/metrics/types";
import { scoreVlmRanking } from "../../engine/metrics/vlmRetrieval";
import type { VlmRetrievalState } from "../../types/engine";

export function vlmComparisonRows(state: VlmRetrievalState): MetricRow[] {
  const a = scoreVlmRanking(state, state.rankingA);
  const b = scoreVlmRanking(state, state.rankingB);
  return [
    { key: "vlmRecallAt1", label: "Recall@1", a: a.recallAt1, b: b.recallAt1, higherIsBetter: true },
    { key: "vlmRecallAt3", label: "Recall@3", a: a.recallAt3, b: b.recallAt3, higherIsBetter: true },
    { key: "vlmMrr", label: "MRR", a: a.mrr, b: b.mrr, higherIsBetter: true },
    {
      key: "vlmAveragePrecision",
      label: "AP (one query)",
      a: a.averagePrecision,
      b: b.averagePrecision,
      higherIsBetter: true,
    },
    { key: "vlmNdcgAt3", label: "nDCG@3", a: a.ndcgAt3, b: b.ndcgAt3, higherIsBetter: true },
    {
      key: "vlmClipScore",
      label: "CLIPScore (top-1)",
      a: a.clipScore,
      b: b.clipScore,
      higherIsBetter: true,
    },
  ];
}
