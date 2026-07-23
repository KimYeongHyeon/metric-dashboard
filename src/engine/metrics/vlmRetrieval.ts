import type { VlmRetrievalState } from "../../types/engine";

export interface VlmMetricValues {
  readonly recallAt1: number;
  readonly recallAt3: number;
  readonly mrr: number;
  readonly averagePrecision: number;
  readonly ndcgAt3: number;
  readonly clipScore: number;
}

function relevantCount(relevance: readonly number[]): number {
  return relevance.filter((value) => value > 0).length;
}

export function recallAtK(
  relevance: readonly number[],
  k: number,
  totalRelevant = relevantCount(relevance),
): number {
  const total = Math.max(0, totalRelevant);
  if (total === 0 || k <= 0) return 0;
  return relevantCount(relevance.slice(0, k)) / total;
}

export function reciprocalRank(relevance: readonly number[]): number {
  const first = relevance.findIndex((value) => value > 0);
  return first === -1 ? 0 : 1 / (first + 1);
}

export function averagePrecision(
  relevance: readonly number[],
  totalRelevant = relevantCount(relevance),
): number {
  const total = Math.max(0, totalRelevant);
  if (total === 0) return 0;
  let hits = 0;
  let sum = 0;
  relevance.forEach((value, index) => {
    if (value <= 0) return;
    hits += 1;
    sum += hits / (index + 1);
  });
  return sum / total;
}

function discountedGain(relevance: readonly number[], k: number): number {
  return relevance.slice(0, Math.max(0, k)).reduce(
    (sum, value, index) => sum + (2 ** Math.max(0, value) - 1) / Math.log2(index + 2),
    0,
  );
}

export function ndcgAtK(
  relevance: readonly number[],
  k: number,
  judgedRelevance: readonly number[] = relevance,
): number {
  const ideal = [...judgedRelevance].sort((a, b) => b - a);
  const idealGain = discountedGain(ideal, k);
  return idealGain === 0 ? 0 : discountedGain(relevance, k) / idealGain;
}

export function cosineSimilarity(a: readonly number[], b: readonly number[]): number {
  if (a.length === 0 || a.length !== b.length) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let index = 0; index < a.length; index += 1) {
    const left = a[index] ?? 0;
    const right = b[index] ?? 0;
    dot += left * right;
    normA += left * left;
    normB += right * right;
  }
  return normA === 0 || normB === 0 ? 0 : dot / Math.sqrt(normA * normB);
}

export function clipScore(
  imageEmbedding: readonly number[],
  textEmbedding: readonly number[],
  weight = 2.5,
): number {
  return weight * Math.max(cosineSimilarity(imageEmbedding, textEmbedding), 0);
}

function orderedItems(state: VlmRetrievalState, ranking: readonly string[]) {
  const byId = new Map(state.items.map((item) => [item.id, item]));
  const seen = new Set<string>();
  return ranking.flatMap((id) => {
    if (seen.has(id)) return [];
    seen.add(id);
    const item = byId.get(id);
    return item ? [item] : [];
  });
}

export function scoreVlmRanking(
  state: VlmRetrievalState,
  ranking: readonly string[],
): VlmMetricValues {
  const items = orderedItems(state, ranking);
  const relevance = items.map((item) => item.relevance);
  const judgedRelevance = state.items.map((item) => item.relevance);
  const totalRelevant = relevantCount(judgedRelevance);
  const first = items[0];
  return {
    recallAt1: recallAtK(relevance, 1, totalRelevant),
    recallAt3: recallAtK(relevance, 3, totalRelevant),
    mrr: reciprocalRank(relevance),
    averagePrecision: averagePrecision(relevance, totalRelevant),
    ndcgAt3: ndcgAtK(relevance, 3, judgedRelevance),
    clipScore: first ? clipScore(state.queryEmbedding, first.embedding) : 0,
  };
}
