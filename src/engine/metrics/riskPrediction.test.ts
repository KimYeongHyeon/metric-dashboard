import { describe, expect, it } from "vitest";
import type { RiskPredictionCase } from "../../types/engine";
import {
  brierScore,
  brierContributions,
  calibrationLine,
  concordanceIndex,
  constantHazardRisk,
  integratedBrierScore,
  decisionCurve,
  netBenefit,
  timeDependentAuc,
  rocCurveAtHorizon,
} from "./riskPrediction";

const CASES: readonly RiskPredictionCase[] = [
  { id: "p1", eventTime: 2, eventObserved: true, riskA: 0.9, riskB: 0.6 },
  { id: "p2", eventTime: 4, eventObserved: true, riskA: 0.7, riskB: 0.8 },
  { id: "p3", eventTime: 8, eventObserved: false, riskA: 0.2, riskB: 0.4 },
  { id: "p4", eventTime: 3, eventObserved: false, riskA: 0.1, riskB: 0.2 },
];

describe("risk prediction metrics", () => {
  it("handles time ordering and censoring in discrimination metrics", () => {
    expect(concordanceIndex(CASES, "A")).toBe(1);
    expect(timeDependentAuc(CASES, "A", 5)).toBe(1);
    expect(timeDependentAuc(CASES, "B", 5)).toBe(1);
    const curve = rocCurveAtHorizon(CASES, "A", 5);
    expect(curve[0]).toMatchObject({ falsePositiveRate: 0, truePositiveRate: 0 });
    expect(curve.at(-1)).toMatchObject({ falsePositiveRate: 1, truePositiveRate: 1 });
  });

  it("excludes cases censored before the selected horizon", () => {
    expect(brierScore(CASES, "A", 5)).toBeCloseTo(0.0466667);
    expect(calibrationLine(CASES, "A", 5).expectedObservedRatio).toBeCloseTo(0.9);
    expect(brierContributions(CASES, "A", 5)).toHaveLength(3);
  });

  it("computes threshold-weighted net benefit", () => {
    expect(netBenefit(CASES, "A", 5, 0.5)).toBeCloseTo(2 / 3);
    expect(netBenefit(CASES, "B", 5, 0.7)).toBeCloseTo(1 / 3);
    const curve = decisionCurve(CASES, "A", 5, [0.5]);
    expect(curve).toHaveLength(1);
    expect(curve[0]?.threshold).toBe(0.5);
    expect(curve[0]?.model).toBeCloseTo(2 / 3);
    expect(curve[0]?.treatAll).toBeCloseTo(1 / 3);
    expect(curve[0]?.treatNone).toBe(0);
  });

  it("integrates Brier scores under the demo constant-hazard curve", () => {
    expect(constantHazardRisk(0.75, 2, 4)).toBe(0.5);
    expect(Number.isFinite(integratedBrierScore(CASES, "A", 5))).toBe(true);
  });

  it("returns NaN when a comparison is not identifiable", () => {
    expect(timeDependentAuc([], "A", 5)).toBeNaN();
    expect(concordanceIndex([CASES[0]!], "A")).toBeNaN();
    expect(netBenefit(CASES, "A", 5, 1)).toBeNaN();
  });
});
