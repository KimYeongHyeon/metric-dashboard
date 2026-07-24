import type {
  RiskPredictionCase,
  RiskPredictionState,
} from "../../types/engine";

export type RiskModel = "A" | "B";

export interface CalibrationPoint {
  readonly predicted: number;
  readonly observed: number;
  readonly count: number;
}

export interface RocPoint {
  readonly threshold: number;
  readonly falsePositiveRate: number;
  readonly truePositiveRate: number;
}

export interface BrierContribution {
  readonly id: string;
  readonly predicted: number;
  readonly outcome: 0 | 1;
  readonly squaredError: number;
}

export interface DecisionCurvePoint {
  readonly threshold: number;
  readonly model: number;
  readonly treatAll: number;
  readonly treatNone: 0;
}

export interface RiskMetricValues {
  readonly aucAtHorizon: number;
  readonly cIndex: number;
  readonly brier: number;
  readonly integratedBrier: number;
  readonly calibrationGap: number;
  readonly calibrationSlope: number;
  readonly calibrationIntercept: number;
  readonly expectedObservedRatio: number;
  readonly netBenefit: number;
}

const EPS = 1e-12;

function risk(case_: RiskPredictionCase, model: RiskModel): number {
  return model === "A" ? case_.riskA : (case_.riskB ?? Number.NaN);
}

function knownOutcome(
  case_: RiskPredictionCase,
  horizon: number,
): 0 | 1 | undefined {
  if (case_.eventObserved && case_.eventTime <= horizon) return 1;
  if (!case_.eventObserved && case_.eventTime < horizon) return undefined;
  return 0;
}

export function outcomeAtHorizon(
  case_: RiskPredictionCase,
  horizon: number,
): 0 | 1 | undefined {
  return knownOutcome(case_, horizon);
}

export function riskScore(
  case_: RiskPredictionCase,
  model: RiskModel,
): number {
  return risk(case_, model);
}

function comparableScore(left: number, right: number): number {
  if (left === right) return 0.5;
  return left > right ? 1 : 0;
}

export function timeDependentAuc(
  cases: readonly RiskPredictionCase[],
  model: RiskModel,
  horizon: number,
): number {
  const positives = cases.filter((case_) => knownOutcome(case_, horizon) === 1);
  const negatives = cases.filter((case_) => knownOutcome(case_, horizon) === 0);
  if (positives.length === 0 || negatives.length === 0) return Number.NaN;

  let concordant = 0;
  let pairs = 0;
  for (const positive of positives) {
    for (const negative of negatives) {
      const positiveRisk = risk(positive, model);
      const negativeRisk = risk(negative, model);
      if (!Number.isFinite(positiveRisk) || !Number.isFinite(negativeRisk)) continue;
      concordant += comparableScore(positiveRisk, negativeRisk);
      pairs += 1;
    }
  }
  return pairs === 0 ? Number.NaN : concordant / pairs;
}

export function rocCurveAtHorizon(
  cases: readonly RiskPredictionCase[],
  model: RiskModel,
  horizon: number,
): RocPoint[] {
  const known = cases.flatMap((case_) => {
    const outcome = knownOutcome(case_, horizon);
    const score = risk(case_, model);
    return outcome === undefined || !Number.isFinite(score)
      ? []
      : [{ outcome, score }];
  });
  const positives = known.filter((item) => item.outcome === 1).length;
  const negatives = known.length - positives;
  if (positives === 0 || negatives === 0) return [];
  const thresholds = [
    Number.POSITIVE_INFINITY,
    ...[...new Set(known.map((item) => item.score))].sort((a, b) => b - a),
    Number.NEGATIVE_INFINITY,
  ];
  return thresholds.map((threshold) => {
    let truePositive = 0;
    let falsePositive = 0;
    for (const item of known) {
      if (item.score < threshold) continue;
      if (item.outcome === 1) truePositive += 1;
      else falsePositive += 1;
    }
    return {
      threshold,
      falsePositiveRate: falsePositive / negatives,
      truePositiveRate: truePositive / positives,
    };
  });
}

export function concordanceIndex(
  cases: readonly RiskPredictionCase[],
  model: RiskModel,
): number {
  let concordant = 0;
  let pairs = 0;
  for (let left = 0; left < cases.length; left += 1) {
    for (let right = left + 1; right < cases.length; right += 1) {
      const a = cases[left];
      const b = cases[right];
      if (!a || !b) continue;
      let earlier: RiskPredictionCase | undefined;
      let later: RiskPredictionCase | undefined;
      if (a.eventObserved && a.eventTime < b.eventTime) {
        earlier = a;
        later = b;
      } else if (b.eventObserved && b.eventTime < a.eventTime) {
        earlier = b;
        later = a;
      }
      if (!earlier || !later) continue;
      const earlierRisk = risk(earlier, model);
      const laterRisk = risk(later, model);
      if (!Number.isFinite(earlierRisk) || !Number.isFinite(laterRisk)) continue;
      concordant += comparableScore(earlierRisk, laterRisk);
      pairs += 1;
    }
  }
  return pairs === 0 ? Number.NaN : concordant / pairs;
}

export function calibrationPoints(
  cases: readonly RiskPredictionCase[],
  model: RiskModel,
  horizon: number,
  binCount = 5,
): CalibrationPoint[] {
  const bins = Array.from({ length: binCount }, () => ({
    predicted: 0,
    observed: 0,
    count: 0,
  }));
  for (const case_ of cases) {
    const outcome = knownOutcome(case_, horizon);
    const predicted = risk(case_, model);
    if (outcome === undefined || !Number.isFinite(predicted)) continue;
    const index = Math.min(
      binCount - 1,
      Math.max(0, Math.floor(predicted * binCount)),
    );
    const bin = bins[index];
    if (!bin) continue;
    bin.predicted += predicted;
    bin.observed += outcome;
    bin.count += 1;
  }
  return bins
    .filter((bin) => bin.count > 0)
    .map((bin) => ({
      predicted: bin.predicted / bin.count,
      observed: bin.observed / bin.count,
      count: bin.count,
    }));
}

export function calibrationLine(
  cases: readonly RiskPredictionCase[],
  model: RiskModel,
  horizon: number,
): { slope: number; intercept: number; gap: number; expectedObservedRatio: number } {
  const pairs = cases.flatMap((case_) => {
    const outcome = knownOutcome(case_, horizon);
    const predicted = risk(case_, model);
    return outcome === undefined || !Number.isFinite(predicted)
      ? []
      : [{ predicted, outcome }];
  });
  if (pairs.length === 0) {
    return {
      slope: Number.NaN,
      intercept: Number.NaN,
      gap: Number.NaN,
      expectedObservedRatio: Number.NaN,
    };
  }
  const meanPredicted =
    pairs.reduce((sum, pair) => sum + pair.predicted, 0) / pairs.length;
  const meanObserved =
    pairs.reduce((sum, pair) => sum + pair.outcome, 0) / pairs.length;
  const covariance = pairs.reduce(
    (sum, pair) =>
      sum + (pair.predicted - meanPredicted) * (pair.outcome - meanObserved),
    0,
  );
  const variance = pairs.reduce(
    (sum, pair) => sum + (pair.predicted - meanPredicted) ** 2,
    0,
  );
  const slope = variance < EPS ? Number.NaN : covariance / variance;
  const observedTotal = pairs.reduce((sum, pair) => sum + pair.outcome, 0);
  return {
    slope,
    intercept: Number.isFinite(slope)
      ? meanObserved - slope * meanPredicted
      : Number.NaN,
    gap: Math.abs(meanPredicted - meanObserved),
    expectedObservedRatio:
      observedTotal === 0
        ? Number.NaN
        : pairs.reduce((sum, pair) => sum + pair.predicted, 0) / observedTotal,
  };
}

export function brierScore(
  cases: readonly RiskPredictionCase[],
  model: RiskModel,
  horizon: number,
  predictionAtTime?: (case_: RiskPredictionCase, time: number) => number,
): number {
  let error = 0;
  let count = 0;
  for (const case_ of cases) {
    const outcome = knownOutcome(case_, horizon);
    const predicted = predictionAtTime
      ? predictionAtTime(case_, horizon)
      : risk(case_, model);
    if (outcome === undefined || !Number.isFinite(predicted)) continue;
    error += (predicted - outcome) ** 2;
    count += 1;
  }
  return count === 0 ? Number.NaN : error / count;
}

export function brierContributions(
  cases: readonly RiskPredictionCase[],
  model: RiskModel,
  horizon: number,
): BrierContribution[] {
  return cases.flatMap((case_) => {
    const outcome = knownOutcome(case_, horizon);
    const predicted = risk(case_, model);
    if (outcome === undefined || !Number.isFinite(predicted)) return [];
    return [
      {
        id: case_.id,
        predicted,
        outcome,
        squaredError: (predicted - outcome) ** 2,
      },
    ];
  });
}

export function constantHazardRisk(
  probabilityAtHorizon: number,
  time: number,
  horizon: number,
): number {
  if (horizon <= 0) return Number.NaN;
  const probability = Math.min(1 - EPS, Math.max(0, probabilityAtHorizon));
  return 1 - (1 - probability) ** (time / horizon);
}

export function integratedBrierScore(
  cases: readonly RiskPredictionCase[],
  model: RiskModel,
  horizon: number,
): number {
  if (horizon <= 0) return Number.NaN;
  const times = [0.25, 0.5, 0.75, 1].map((fraction) => horizon * fraction);
  const scores = times
    .map((time) =>
      brierScore(cases, model, time, (case_, currentTime) =>
        constantHazardRisk(risk(case_, model), currentTime, horizon),
      ),
    )
    .filter(Number.isFinite);
  return scores.length === 0
    ? Number.NaN
    : scores.reduce((sum, score) => sum + score, 0) / scores.length;
}

export function netBenefit(
  cases: readonly RiskPredictionCase[],
  model: RiskModel,
  horizon: number,
  threshold: number,
): number {
  if (!(threshold > 0 && threshold < 1)) return Number.NaN;
  let truePositive = 0;
  let falsePositive = 0;
  let count = 0;
  for (const case_ of cases) {
    const outcome = knownOutcome(case_, horizon);
    const predicted = risk(case_, model);
    if (outcome === undefined || !Number.isFinite(predicted)) continue;
    if (predicted >= threshold) {
      if (outcome === 1) truePositive += 1;
      else falsePositive += 1;
    }
    count += 1;
  }
  if (count === 0) return Number.NaN;
  return (
    truePositive / count -
    (falsePositive / count) * (threshold / (1 - threshold))
  );
}

export function treatAllNetBenefit(
  cases: readonly RiskPredictionCase[],
  horizon: number,
  threshold: number,
): number {
  if (!(threshold > 0 && threshold < 1)) return Number.NaN;
  const outcomes = cases
    .map((case_) => knownOutcome(case_, horizon))
    .filter((outcome): outcome is 0 | 1 => outcome !== undefined);
  if (outcomes.length === 0) return Number.NaN;
  const prevalence =
    outcomes.reduce<number>((sum, outcome) => sum + outcome, 0) /
    outcomes.length;
  return (
    prevalence -
    (1 - prevalence) * (threshold / (1 - threshold))
  );
}

export function decisionCurve(
  cases: readonly RiskPredictionCase[],
  model: RiskModel,
  horizon: number,
  thresholds: readonly number[],
): DecisionCurvePoint[] {
  return thresholds.map((threshold) => ({
    threshold,
    model: netBenefit(cases, model, horizon, threshold),
    treatAll: treatAllNetBenefit(cases, horizon, threshold),
    treatNone: 0,
  }));
}

export function riskMetricValues(
  state: RiskPredictionState,
  model: RiskModel,
): RiskMetricValues {
  const calibration = calibrationLine(
    state.cases,
    model,
    state.horizon,
  );
  return {
    aucAtHorizon: timeDependentAuc(
      state.cases,
      model,
      state.horizon,
    ),
    cIndex: concordanceIndex(state.cases, model),
    brier: brierScore(state.cases, model, state.horizon),
    integratedBrier: integratedBrierScore(
      state.cases,
      model,
      state.horizon,
    ),
    calibrationGap: calibration.gap,
    calibrationSlope: calibration.slope,
    calibrationIntercept: calibration.intercept,
    expectedObservedRatio: calibration.expectedObservedRatio,
    netBenefit: netBenefit(
      state.cases,
      model,
      state.horizon,
      state.threshold,
    ),
  };
}
