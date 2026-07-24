import { describe, expect, it } from "vitest";
import { winner } from "../../components/metrics/detectDisagreements";
import { riskComparisonRows } from "./comparisonRows";
import { riskPredictionScenarios } from "./scenarios";

describe("risk prediction scenarios", () => {
  for (const scenario of riskPredictionScenarios) {
    it(`${scenario.id} carries finite A/B metrics and a real lead flip`, () => {
      const state = scenario.state.riskPrediction;
      expect(state).toBeDefined();
      const rows = riskComparisonRows(state!);
      expect(rows.every((row) => Number.isFinite(row.a) && Number.isFinite(row.b))).toBe(true);
      const leads = rows.map(winner);
      expect(leads).toContain("A");
      expect(leads).toContain("B");
    });
  }
});
