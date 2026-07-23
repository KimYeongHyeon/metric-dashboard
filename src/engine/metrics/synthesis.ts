import type { Vec2 } from "../../types/engine";

export type Matrix2 = [[number, number], [number, number]];

export interface DistributionStats {
  mean: Vec2;
  covariance: Matrix2;
}

export interface GenerativePrecisionRecall {
  precision: number;
  recall: number;
}

function finitePoint(point: Vec2): boolean {
  return Number.isFinite(point[0]) && Number.isFinite(point[1]);
}

function dot(a: Vec2, b: Vec2): number {
  return a[0] * b[0] + a[1] * b[1];
}

function distance(a: Vec2, b: Vec2): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}

function determinant(matrix: Matrix2): number {
  return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
}

export function distributionStats(points: readonly Vec2[]): DistributionStats | undefined {
  if (points.length < 2 || !points.every(finitePoint)) return undefined;

  const mean: Vec2 = [
    points.reduce((sum, point) => sum + point[0], 0) / points.length,
    points.reduce((sum, point) => sum + point[1], 0) / points.length,
  ];
  let xx = 0;
  let xy = 0;
  let yy = 0;
  for (const point of points) {
    const dx = point[0] - mean[0];
    const dy = point[1] - mean[1];
    xx += dx * dx;
    xy += dx * dy;
    yy += dy * dy;
  }
  const denominator = points.length - 1;
  return {
    mean,
    covariance: [
      [xx / denominator, xy / denominator],
      [xy / denominator, yy / denominator],
    ],
  };
}

/**
 * Gaussian Fréchet distance for two-dimensional feature samples.
 *
 * The 2x2 Bures trace term has a closed form, so the browser needs no matrix
 * dependency: tr(sqrt(A)) = sqrt(tr(A) + 2 sqrt(det(A))).
 */
export function frechetFeatureDistance(
  reference: readonly Vec2[],
  generated: readonly Vec2[],
): number {
  const ref = distributionStats(reference);
  const gen = distributionStats(generated);
  if (!ref || !gen) return Number.NaN;

  const meanDistance =
    (ref.mean[0] - gen.mean[0]) ** 2 + (ref.mean[1] - gen.mean[1]) ** 2;
  const a = ref.covariance;
  const b = gen.covariance;
  const traceA = a[0][0] + a[1][1];
  const traceB = b[0][0] + b[1][1];
  const traceProduct =
    a[0][0] * b[0][0] +
    a[0][1] * b[1][0] +
    a[1][0] * b[0][1] +
    a[1][1] * b[1][1];
  const determinantProduct = Math.max(0, determinant(a) * determinant(b));
  const crossTrace = Math.sqrt(
    Math.max(0, traceProduct + 2 * Math.sqrt(determinantProduct)),
  );

  return Math.max(0, meanDistance + traceA + traceB - 2 * crossTrace);
}

function polynomialKernel(a: Vec2, b: Vec2): number {
  return (dot(a, b) / 2 + 1) ** 3;
}

/** Unbiased degree-3 polynomial-kernel MMD², conventionally reported as KID. */
export function kernelInceptionDistance(
  reference: readonly Vec2[],
  generated: readonly Vec2[],
): number {
  if (
    reference.length < 2 ||
    generated.length < 2 ||
    !reference.every(finitePoint) ||
    !generated.every(finitePoint)
  ) {
    return Number.NaN;
  }

  let withinReference = 0;
  for (let i = 0; i < reference.length; i += 1) {
    for (let j = 0; j < reference.length; j += 1) {
      if (i !== j) withinReference += polynomialKernel(reference[i], reference[j]);
    }
  }

  let withinGenerated = 0;
  for (let i = 0; i < generated.length; i += 1) {
    for (let j = 0; j < generated.length; j += 1) {
      if (i !== j) withinGenerated += polynomialKernel(generated[i], generated[j]);
    }
  }

  let cross = 0;
  for (const refPoint of reference) {
    for (const generatedPoint of generated) {
      cross += polynomialKernel(refPoint, generatedPoint);
    }
  }

  return (
    withinReference / (reference.length * (reference.length - 1)) +
    withinGenerated / (generated.length * (generated.length - 1)) -
    (2 * cross) / (reference.length * generated.length)
  );
}

/** Distance from each point to its kth nearest neighbor in the same sample. */
export function supportRadii(points: readonly Vec2[], k: number): number[] {
  if (
    !Number.isInteger(k) ||
    k < 1 ||
    points.length <= k ||
    !points.every(finitePoint)
  ) {
    return [];
  }
  return points.map((point, index) =>
    points
      .map((candidate, candidateIndex) =>
        candidateIndex === index ? Number.POSITIVE_INFINITY : distance(point, candidate),
      )
      .sort((a, b) => a - b)[k - 1],
  );
}

function insideSupport(point: Vec2, centers: readonly Vec2[], radii: readonly number[]): boolean {
  return centers.some(
    (center, index) => distance(point, center) <= radii[index] + Number.EPSILON * 16,
  );
}

/**
 * Improved generative precision/recall using k-nearest-neighbor support balls.
 * Precision checks generated points against reference support; recall reverses
 * that direction.
 */
export function generativePrecisionRecall(
  reference: readonly Vec2[],
  generated: readonly Vec2[],
  k: number,
): GenerativePrecisionRecall {
  const referenceRadii = supportRadii(reference, k);
  const generatedRadii = supportRadii(generated, k);
  if (
    referenceRadii.length !== reference.length ||
    generatedRadii.length !== generated.length
  ) {
    return { precision: Number.NaN, recall: Number.NaN };
  }

  const precise = generated.filter((point) =>
    insideSupport(point, reference, referenceRadii),
  ).length;
  const recalled = reference.filter((point) =>
    insideSupport(point, generated, generatedRadii),
  ).length;
  return {
    precision: precise / generated.length,
    recall: recalled / reference.length,
  };
}
