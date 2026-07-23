import { describe, expect, it } from "vitest";
import { winner } from "../../components/metrics/detectDisagreements";
import { vlmComparisonRows } from "./comparisonRows";
import { VLM_PRESETS } from "./presets";

describe("VLM retrieval presets", () => {
  it("ships three distinct ranking trade-offs", () => {
    expect(VLM_PRESETS.map((preset) => preset.id)).toEqual([
      "first-hit-vs-coverage",
      "similarity-vs-assertion",
      "exact-vs-many-relevant",
    ]);
    expect(VLM_PRESETS.map((preset) => preset.state.queryVisual)).toEqual([
      "opacity",
      "no-pneumothorax",
      "bilateral-effusion",
    ]);
  });

  it("makes every documented A-vs-B rank flip numerically true", () => {
    for (const preset of VLM_PRESETS) {
      const winners = vlmComparisonRows(preset.state).map(winner);
      expect(winners, preset.id).toContain("A");
      expect(winners, preset.id).toContain("B");
    }
  });

  it("keeps rankings complete and bilingual", () => {
    for (const preset of VLM_PRESETS) {
      const ids = preset.state.items.map((item) => item.id).sort();
      expect([...preset.state.rankingA].sort()).toEqual(ids);
      expect([...preset.state.rankingB].sort()).toEqual(ids);
      expect(preset.descriptionKo).toMatch(/[가-힣]/);
      expect(preset.state.items.every((item) => item.label.ko && item.label.en)).toBe(true);
    }
  });
});
