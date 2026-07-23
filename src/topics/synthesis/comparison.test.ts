import { describe, expect, it } from "vitest";
import { winner } from "../../components/metrics/detectDisagreements";
import { synthesisComparisonRows } from "../../components/metrics/synthesisComparisonRows";
import { synthesisScenarios } from "./scenarios";

describe("synthesis scenario comparisons", () => {
  for (const scenario of synthesisScenarios) {
    it(`${scenario.id} is finite and produces an A/B rank flip`, () => {
      const state = scenario.state.synthesis;
      expect(state).toBeDefined();
      if (!state) throw new TypeError("synthesis scenario data missing");
      const rows = synthesisComparisonRows(state);
      for (const row of rows) {
        expect(Number.isFinite(row.a)).toBe(true);
        expect(Number.isFinite(row.b)).toBe(true);
      }
      const winners = rows.map(winner);
      expect(winners).toContain("A");
      expect(winners).toContain("B");
    });
  }
});
