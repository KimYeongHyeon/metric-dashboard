import { describe, expect, it } from "vitest";
import type { ReaderStudyState } from "../../types/engine";
import {
  readerCaseCounts,
  readerConditionMetrics,
  readerTransitionMetrics,
} from "./readerStudy";

const state: ReaderStudyState = {
  readings: [
    {
      readerId: "R1",
      caseId: "C1",
      actual: "positive",
      ai: "positive",
      unaided: "negative",
      assisted: "positive",
      unaidedTimeSec: 60,
      assistedTimeSec: 40,
      unaidedWorkload: 70,
      assistedWorkload: 50,
    },
    {
      readerId: "R1",
      caseId: "C2",
      actual: "negative",
      ai: "positive",
      unaided: "negative",
      assisted: "positive",
      unaidedTimeSec: 40,
      assistedTimeSec: 30,
      unaidedWorkload: 50,
      assistedWorkload: 40,
    },
    {
      readerId: "R2",
      caseId: "C1",
      actual: "positive",
      ai: "positive",
      unaided: "positive",
      assisted: "positive",
      unaidedTimeSec: 50,
      assistedTimeSec: 35,
      unaidedWorkload: 60,
      assistedWorkload: 45,
    },
    {
      readerId: "R2",
      caseId: "C2",
      actual: "negative",
      ai: "negative",
      unaided: "positive",
      assisted: "negative",
      unaidedTimeSec: 30,
      assistedTimeSec: 25,
      unaidedWorkload: 40,
      assistedWorkload: 35,
    },
  ],
};

describe("reader study metrics", () => {
  it("computes condition-level paired performance and efficiency", () => {
    expect(readerConditionMetrics(state, "unaided")).toEqual({
      sensitivity: 0.5,
      specificity: 0.5,
      accuracy: 0.5,
      meanTimeSec: 45,
      meanWorkload: 55,
    });
    expect(readerConditionMetrics(state, "assisted")).toEqual({
      sensitivity: 1,
      specificity: 0.5,
      accuracy: 0.75,
      meanTimeSec: 32.5,
      meanWorkload: 42.5,
    });
  });

  it("separates corrections from AI-induced errors and agreement", () => {
    const metrics = readerTransitionMetrics(state);
    expect(metrics.corrected).toBe(2);
    expect(metrics.inducedErrors).toBe(1);
    expect(metrics.correctionRate).toBe(1);
    expect(metrics.automationBiasRate).toBe(0.5);
    expect(metrics.acceptanceRate).toBe(1);
    expect(metrics.observedAgreement).toBe(1);
    expect(metrics.cohenKappa).toBe(1);
  });

  it("counts reader and case sampling units independently", () => {
    expect(readerCaseCounts(state)).toEqual({ readers: 2, cases: 2, observations: 4 });
  });

  it("returns NaN when a denominator is undefined", () => {
    const empty = { readings: [] };
    expect(readerConditionMetrics(empty, "assisted").accuracy).toBeNaN();
    expect(readerTransitionMetrics(empty).cohenKappa).toBeNaN();
  });
});
