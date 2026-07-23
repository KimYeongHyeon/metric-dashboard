import { describe, expect, it } from "vitest";
import { SYNTH_GATING, SYNTH_STAGE_PROMPT, SYNTH_THESIS } from "./guidedCopy";

describe("synthesis guided copy", () => {
  it("covers every stage in Korean and English without absolute verdicts", () => {
    const text = JSON.stringify([SYNTH_GATING, SYNTH_STAGE_PROMPT, SYNTH_THESIS]);
    for (const stage of ["reference", "a", "b"] as const) {
      expect(SYNTH_STAGE_PROMPT[stage].ko).toBeTruthy();
      expect(SYNTH_STAGE_PROMPT[stage].en).toBeTruthy();
    }
    expect(text).not.toMatch(/좋음|나쁨|우수|열등|\bgood\b|\bbad\b/i);
  });
});
