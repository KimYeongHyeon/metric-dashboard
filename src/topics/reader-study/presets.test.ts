import { describe, expect, it } from "vitest";
import { winner } from "../../components/metrics/detectDisagreements";
import { readerStudyComparisonRows } from "./comparisonRows";
import { READER_STUDY_PRESETS } from "./presets";

describe("reader-study presets", () => {
  it("contains several complete multi-reader, multi-case examples", () => {
    expect(READER_STUDY_PRESETS.length).toBeGreaterThanOrEqual(3);
    for (const preset of READER_STUDY_PRESETS) {
      const readings = preset.state.readerStudy?.readings ?? [];
      expect(new Set(readings.map((reading) => reading.readerId)).size).toBeGreaterThan(1);
      expect(new Set(readings.map((reading) => reading.caseId)).size).toBeGreaterThan(1);
    }
  });

  it("contains metric rank flips under the real engine", () => {
    for (const preset of READER_STUDY_PRESETS) {
      const state = preset.state.readerStudy;
      expect(state).toBeDefined();
      const winners = new Set(readerStudyComparisonRows(state!).map(winner));
      expect(winners.has("A")).toBe(true);
      expect(winners.has("B")).toBe(true);
    }
  });
});
