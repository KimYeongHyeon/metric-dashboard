import { describe, expect, it } from "vitest";
import { winner } from "../../components/metrics/detectDisagreements";
import { vlmComparisonRows } from "./comparisonRows";
import { vlmScenarios } from "./scenarios";
import { vlmScenariosKo } from "./scenariosKo";

describe("VLM scenarios", () => {
  it("keeps Korean and English scenario ids in parity", () => {
    expect(vlmScenariosKo.map((scenario) => scenario.id)).toEqual(
      vlmScenarios.map((scenario) => scenario.id),
    );
  });

  it("keeps every scenario read-only comparison numerically rank-flipped", () => {
    for (const scenario of vlmScenarios) {
      const data = scenario.state.vlmRetrieval;
      expect(data).toBeDefined();
      if (!data) throw new TypeError("VLM retrieval state missing");
      const winners = vlmComparisonRows(data).map(winner);
      expect(winners, scenario.id).toContain("A");
      expect(winners, scenario.id).toContain("B");
    }
  });
});
