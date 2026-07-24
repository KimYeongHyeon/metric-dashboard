import { describe, expect, it } from "vitest";
import { riskMetricValues } from "../../engine/metrics/riskPrediction";
import { RISK_PRESETS } from "./presets";

describe("RISK_PRESETS", () => {
  it("offers several bilingual, numerically valid examples", () => {
    expect(RISK_PRESETS.length).toBeGreaterThanOrEqual(4);
    expect(new Set(RISK_PRESETS.map((preset) => preset.id)).size).toBe(
      RISK_PRESETS.length,
    );
    for (const preset of RISK_PRESETS) {
      expect(preset.label.trim()).not.toBe("");
      expect(preset.labelKo.trim()).not.toBe("");
      expect(preset.description.trim()).not.toBe("");
      expect(preset.descriptionKo.trim()).not.toBe("");
      expect(preset.state.cases.length).toBeGreaterThanOrEqual(6);
      expect(Number.isFinite(riskMetricValues(preset.state, "A").cIndex)).toBe(
        true,
      );
      expect(Number.isFinite(riskMetricValues(preset.state, "B").brier)).toBe(
        true,
      );
    }
  });
});
