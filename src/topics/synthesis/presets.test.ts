import { describe, expect, it } from "vitest";
import { winner } from "../../components/metrics/detectDisagreements";
import { synthesisComparisonRows } from "../../components/metrics/synthesisComparisonRows";
import { SYNTH_PRESETS } from "./presets";

describe("SYNTH_PRESETS", () => {
  it("ships a row of at least four examples", () => {
    expect(SYNTH_PRESETS.length).toBeGreaterThanOrEqual(4);
  });

  for (const preset of SYNTH_PRESETS) {
    it(`${preset.id} computes finite values and a genuine A/B trade-off`, () => {
      const rows = synthesisComparisonRows(preset.state);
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
