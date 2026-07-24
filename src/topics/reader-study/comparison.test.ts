import { describe, expect, it } from "vitest";
import { winner } from "../../components/metrics/detectDisagreements";
import { readerStudyComparisonRows } from "./comparisonRows";
import { readerStudyScenarios } from "./scenarios";

describe("reader-study scenario comparisons", () => {
  for (const scenario of readerStudyScenarios) {
    it(`${scenario.id} produces a finite unaided/assisted rank flip`, () => {
      const state = scenario.state.readerStudy;
      expect(state).toBeDefined();
      const rows = readerStudyComparisonRows(state!);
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
