import { describe, expect, it } from "vitest";
import { readerStudyLearn } from "./content";
import { readerStudyLearnKo } from "./contentKo";

describe("reader-study Learn content", () => {
  it("keeps complete Korean and English sections in parity", () => {
    const ids = readerStudyLearn.sections.map((section) => section.id);
    expect(readerStudyLearnKo.sections.map((section) => section.id)).toEqual(ids);
    expect(ids).toHaveLength(7);
    for (const learn of [readerStudyLearn, readerStudyLearnKo]) {
      for (const section of learn.sections) {
        expect(section.formula).toBeTruthy();
        expect(section.figure).toBeTruthy();
        expect(section.meaning).toBeTruthy();
        expect(section.features.length).toBeGreaterThanOrEqual(3);
        expect(section.caveats.length).toBeGreaterThanOrEqual(3);
        expect(section.complements).toBeTruthy();
        expect(section.miniSim?.kind).toBe("reader-study-paired");
      }
    }
  });

  it("keeps absolute verdict terms out of user-facing content", () => {
    expect(JSON.stringify([readerStudyLearn, readerStudyLearnKo]))
      .not.toMatch(/좋음|나쁨|우수|열등|\bgood\b|\bbad\b/i);
  });
});
