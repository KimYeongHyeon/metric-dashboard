import { describe, expect, it } from "vitest";
import { winner } from "./detectDisagreements";
import { synthesisComparisonRows } from "./synthesisComparisonRows";

describe("synthesisComparisonRows", () => {
  const rows = synthesisComparisonRows({
    reference: [[0, 0], [0.1, 0], [0.9, 1], [1, 0.9]],
    samplesA: [[0, 0], [0.1, 0.05], [0.05, 0.1], [0.08, 0.02]],
    samplesB: [[0, 0], [0.1, 0], [0.9, 1], [1, 0.9]],
    k: 1,
  });

  it("returns the four synthesis metrics in stable order", () => {
    expect(rows.map((row) => row.key)).toEqual([
      "fid",
      "kid",
      "generativePrecision",
      "generativeRecall",
    ]);
  });

  it("keeps distance and support directions explicit", () => {
    expect(rows.map((row) => row.higherIsBetter)).toEqual([false, false, true, true]);
    expect(rows.map(winner)).toContain("B");
  });

  it("reports ties when A and B contain the same samples", () => {
    const state = {
      reference: [[0, 0], [0, 1], [1, 0], [1, 1]] as [number, number][],
      samplesA: [[0, 0], [0, 1], [1, 0], [1, 1]] as [number, number][],
      samplesB: [[0, 0], [0, 1], [1, 0], [1, 1]] as [number, number][],
      k: 1,
    };
    expect(synthesisComparisonRows(state).map(winner)).toEqual([
      "tie",
      "tie",
      "tie",
      "tie",
    ]);
  });

  it("keeps extreme finite coordinates numerically finite", () => {
    const state = {
      reference: [[-1e6, -1e6], [-1e6, 1e6], [1e6, -1e6], [1e6, 1e6]] as [number, number][],
      samplesA: [[-9e5, -9e5], [-9e5, 9e5], [9e5, -9e5], [9e5, 9e5]] as [number, number][],
      samplesB: [[-8e5, -8e5], [-8e5, 8e5], [8e5, -8e5], [8e5, 8e5]] as [number, number][],
      k: 1,
    };
    for (const row of synthesisComparisonRows(state)) {
      expect(Number.isFinite(row.a)).toBe(true);
      expect(Number.isFinite(row.b)).toBe(true);
    }
  });

  it("increases display precision when two distinct values round to the same number", () => {
    const rowsWithCloseValues = synthesisComparisonRows({
      reference: [[0, 0], [0, 0.1], [0.1, 0], [0.1, 0.1]],
      samplesA: [[0, 0], [0, 0.1], [0.1, 0], [0.1, 0.1]],
      samplesB: [[0.001, 0], [0.001, 0.1], [0.101, 0], [0.101, 0.1]],
      k: 1,
    });
    const fid = rowsWithCloseValues.find((row) => row.key === "fid");
    const decimals = fid?.decimals ?? 2;
    expect(fid?.a).not.toBe(fid?.b);
    expect(decimals).toBeGreaterThan(2);
    expect(fid?.a.toFixed(decimals)).not.toBe(fid?.b.toFixed(decimals));
  });

  it("treats differences hidden at maximum display precision as visual ties", () => {
    const rowsWithSubpixelShift = synthesisComparisonRows({
      reference: [[0, 0], [0, 0.1], [0.1, 0], [0.1, 0.1]],
      samplesA: [[0, 0], [0, 0.1], [0.1, 0], [0.1, 0.1]],
      samplesB: [[1e-8, 0], [1e-8, 0.1], [0.10000001, 0], [0.10000001, 0.1]],
      k: 1,
    });
    const fid = rowsWithSubpixelShift.find((row) => row.key === "fid");
    expect(fid?.a).toBe(fid?.b);
    expect(fid && winner(fid)).toBe("tie");
  });
});
