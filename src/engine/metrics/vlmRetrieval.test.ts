import { describe, expect, it } from "vitest";
import {
  averagePrecision,
  clipScore,
  cosineSimilarity,
  ndcgAtK,
  recallAtK,
  reciprocalRank,
  scoreVlmRanking,
} from "./vlmRetrieval";
import type { VlmRetrievalState } from "../../types/engine";

describe("VLM retrieval metrics", () => {
  it("separates first-hit, coverage, average precision, and graded gain", () => {
    const firstHit = [1, 0, 0, 0, 3, 2];
    const coverage = [0, 3, 2, 1, 0, 0];

    expect(reciprocalRank(firstHit)).toBeGreaterThan(reciprocalRank(coverage));
    expect(recallAtK(coverage, 3)).toBeGreaterThan(recallAtK(firstHit, 3));
    expect(averagePrecision(coverage)).toBeGreaterThan(averagePrecision(firstHit));
    expect(ndcgAtK(coverage, 3)).toBeGreaterThan(ndcgAtK(firstHit, 3));
  });

  it("defines empty, no-relevance, and cutoff edge cases as zero", () => {
    expect(recallAtK([], 3)).toBe(0);
    expect(recallAtK([1, 0], 0)).toBe(0);
    expect(reciprocalRank([0, 0])).toBe(0);
    expect(averagePrecision([0, 0])).toBe(0);
    expect(ndcgAtK([0, 0], 3)).toBe(0);
  });

  it("uses graded relevance and remains bounded", () => {
    expect(ndcgAtK([3, 2, 1, 0], 3)).toBe(1);
    expect(ndcgAtK([1, 2, 3, 0], 3)).toBeLessThan(1);
    expect(ndcgAtK([1, 2, 3, 0], 3)).toBeGreaterThan(0);
  });

  it("computes cosine-based CLIPScore and guards invalid vectors", () => {
    expect(cosineSimilarity([1, 0], [1, 0])).toBe(1);
    expect(clipScore([1, 0], [1, 0])).toBe(2.5);
    expect(clipScore([1, 0], [-1, 0])).toBe(0);
    expect(clipScore([0, 0], [1, 0])).toBe(0);
    expect(clipScore([1], [1, 0])).toBe(0);
  });

  it("returns exact ties for identical rankings and ignores duplicate or unknown ids", () => {
    const state: VlmRetrievalState = {
      queryLabel: { ko: "질의", en: "query" },
      queryCues: [],
      queryVisual: "opacity",
      queryEmbedding: [1, 0],
      items: [
        {
          id: "relevant",
          label: { ko: "관련", en: "relevant" },
          relevance: 3,
          embedding: [1, 0],
        },
      ],
      rankingA: ["relevant"],
      rankingB: ["relevant"],
    };

    expect(scoreVlmRanking(state, state.rankingA)).toEqual(
      scoreVlmRanking(state, [...state.rankingA]),
    );
    expect(scoreVlmRanking(state, ["missing", "relevant", "relevant"]))
      .toEqual(scoreVlmRanking(state, ["relevant"]));
  });

  it("uses the full judged corpus as the denominator for a partial ranking", () => {
    const state: VlmRetrievalState = {
      queryLabel: { ko: "질의", en: "query" },
      queryCues: [],
      queryVisual: "opacity",
      queryEmbedding: [1, 0],
      items: [
        {
          id: "top",
          label: { ko: "상위", en: "top" },
          relevance: 3,
          embedding: [1, 0],
        },
        {
          id: "missing",
          label: { ko: "누락", en: "missing" },
          relevance: 2,
          embedding: [0.8, 0.2],
        },
        {
          id: "irrelevant",
          label: { ko: "무관", en: "irrelevant" },
          relevance: 0,
          embedding: [0, 1],
        },
      ],
      rankingA: ["top"],
      rankingB: [],
    };

    const scores = scoreVlmRanking(state, state.rankingA);
    expect(scores.recallAt1).toBe(0.5);
    expect(scores.recallAt3).toBe(0.5);
    expect(scores.averagePrecision).toBe(0.5);
    expect(scores.ndcgAt3).toBeLessThan(1);
  });
});
