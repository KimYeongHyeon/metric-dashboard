import { describe, expect, it } from "vitest";
import { synthesisFlowStage, synthesisStageLayer, synthesisStageStep } from "./flowStage";
import type { SynthesisComparisonState } from "../../types/engine";

function state(reference = 0, a = 0, b = 0): SynthesisComparisonState {
  const points = (count: number) => Array.from({ length: count }, () => [0.5, 0.5] as [number, number]);
  return { reference: points(reference), samplesA: points(a), samplesB: points(b), k: 1 };
}

describe("synthesis guided flow", () => {
  it("requires two points in each layer before compare", () => {
    expect(synthesisFlowStage(state())).toBe("reference");
    expect(synthesisFlowStage(state(2))).toBe("a");
    expect(synthesisFlowStage(state(2, 2))).toBe("b");
    expect(synthesisFlowStage(state(2, 2, 2))).toBe("compare");
  });

  it("maps stages to guided layers and steps", () => {
    expect(synthesisStageLayer("reference")).toBe("reference");
    expect(synthesisStageLayer("a")).toBe("A");
    expect(synthesisStageLayer("b")).toBe("B");
    expect(synthesisStageLayer("compare")).toBeUndefined();
    expect(["reference", "a", "b", "compare"].map((stage) => synthesisStageStep(stage as never))).toEqual([1, 2, 3, 3]);
  });
});
