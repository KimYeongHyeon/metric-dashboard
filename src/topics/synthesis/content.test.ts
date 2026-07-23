import { describe, expect, it } from "vitest";
import { synthesisLearn } from "./content";
import { synthesisLearnKo } from "./contentKo";

const IDS = ["fid", "kid", "generative-precision", "generative-recall"];

describe("synthesis Learn content", () => {
  it("keeps four complete sections in Korean and English parity", () => {
    expect(synthesisLearn.sections.map((section) => section.id)).toEqual(IDS);
    expect(synthesisLearnKo.sections.map((section) => section.id)).toEqual(IDS);
    for (const learn of [synthesisLearn, synthesisLearnKo]) {
      for (const section of learn.sections) {
        expect(section.formula).toBeTruthy();
        expect(section.figure).toBeTruthy();
        expect(section.meaning).toBeTruthy();
        expect(section.features.length).toBeGreaterThanOrEqual(2);
        expect(section.caveats.length).toBeGreaterThanOrEqual(2);
        expect(section.complements).toBeTruthy();
        expect(section.miniSim?.kind).toBe("synth-feature-space");
      }
      expect(learn.complementarity?.pairs.length).toBeGreaterThanOrEqual(4);
    }
  });

  it("keeps the thesis guard terms out of user-facing content", () => {
    const text = JSON.stringify([synthesisLearn, synthesisLearnKo]);
    expect(text).not.toMatch(/좋음|나쁨|우수|열등|\bgood\b|\bbad\b/i);
  });
});
