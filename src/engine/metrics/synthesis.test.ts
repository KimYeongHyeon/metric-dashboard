import { describe, expect, it } from "vitest";
import type { Vec2 } from "../../types/engine";
import {
  distributionStats,
  frechetFeatureDistance,
  generativePrecisionRecall,
  kernelInceptionDistance,
  supportRadii,
} from "./synthesis";

const POINTS: Vec2[] = [
  [0, 0],
  [1, 0],
  [0, 1],
  [1, 1],
];

describe("synthesis distribution metrics", () => {
  it("computes sample mean and covariance", () => {
    expect(distributionStats(POINTS)).toEqual({
      mean: [0.5, 0.5],
      covariance: [
        [1 / 3, 0],
        [0, 1 / 3],
      ],
    });
  });

  it("returns zero FID for identical samples and is symmetric", () => {
    expect(frechetFeatureDistance(POINTS, POINTS)).toBeCloseTo(0, 12);
    const shifted = POINTS.map(([x, y]) => [x + 0.2, y - 0.1] as Vec2);
    expect(frechetFeatureDistance(POINTS, shifted)).toBeCloseTo(
      frechetFeatureDistance(shifted, POINTS),
      12,
    );
    expect(frechetFeatureDistance(POINTS, shifted)).toBeCloseTo(0.05, 12);
  });

  it("computes symmetric unbiased KID and permits a negative finite estimate", () => {
    const forward = kernelInceptionDistance(POINTS, POINTS);
    expect(forward).toBeLessThan(0);
    expect(forward).toBeCloseTo(kernelInceptionDistance(POINTS, POINTS), 12);
  });

  it("computes k-nearest-neighbor support radii", () => {
    expect(supportRadii(POINTS, 1)).toEqual([1, 1, 1, 1]);
    expect(supportRadii(POINTS, 4)).toEqual([]);
  });

  it("separates support precision from coverage recall", () => {
    const collapsed: Vec2[] = [
      [0, 0],
      [0.1, 0],
      [0, 0.1],
      [0.1, 0.1],
    ];
    const result = generativePrecisionRecall(POINTS, collapsed, 1);
    expect(result.precision).toBe(1);
    expect(result.recall).toBe(0.25);
  });

  it("returns NaN for underspecified or invalid inputs", () => {
    expect(frechetFeatureDistance([[0, 0]], POINTS)).toBeNaN();
    expect(kernelInceptionDistance([[0, 0]], POINTS)).toBeNaN();
    expect(generativePrecisionRecall(POINTS, [[0, 0]], 1).precision).toBeNaN();
    expect(distributionStats([[Number.NaN, 0], [1, 1]])).toBeUndefined();
  });
});
