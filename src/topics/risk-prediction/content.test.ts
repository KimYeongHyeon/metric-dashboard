import { describe, expect, it } from "vitest";
import { riskPredictionLearn } from "./content";
import { riskPredictionLearnKo } from "./contentKo";

describe("risk prediction learn content", () => {
  it("keeps full bilingual section parity with figures and mini simulations", () => {
    expect(riskPredictionLearn.sections.length).toBeGreaterThanOrEqual(8);
    expect(riskPredictionLearnKo.sections.map((section) => section.id)).toEqual(
      riskPredictionLearn.sections.map((section) => section.id),
    );
    for (const section of riskPredictionLearn.sections) {
      expect(section.formula || section.id === "risk-governance").toBeTruthy();
      expect(section.figure).toBeTruthy();
      expect(section.features.length).toBeGreaterThanOrEqual(2);
      expect(section.caveats.length).toBeGreaterThanOrEqual(3);
      expect(section.miniSim?.kind).toBe("risk-time-tradeoff");
    }
  });
});
