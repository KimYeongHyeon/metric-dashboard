import { describe, expect, it } from "vitest";
import { vlmLearn } from "./content";
import { vlmLearnKo } from "./contentKo";

const IDS = ["recall-at-k", "mrr", "map", "ndcg", "clipscore"];

describe("VLM Learn content", () => {
  it("keeps Korean and English sections in parity", () => {
    expect(vlmLearn.sections.map((section) => section.id)).toEqual(IDS);
    expect(vlmLearnKo.sections.map((section) => section.id)).toEqual(IDS);
  });

  it("provides figures, full explanations, and focused miniSims", () => {
    for (const section of vlmLearn.sections) {
      expect(section.formula).toBeTruthy();
      expect(section.figure).toBeTruthy();
      expect(section.features.length).toBeGreaterThanOrEqual(3);
      expect(section.caveats.length).toBeGreaterThanOrEqual(3);
    }
    expect(vlmLearn.sections.flatMap((section) => section.miniSim?.kind ?? [])).toEqual([
      "vlm-first-hit",
      "vlm-graded-order",
      "vlm-embedding-angle",
    ]);
  });

  it("never renders an absolute grade verdict", () => {
    expect(JSON.stringify([vlmLearn, vlmLearnKo])).not.toMatch(
      /좋음|나쁨|우수|열등|\bgood\b|\bbad\b|best metric|worst metric/i,
    );
  });
});
