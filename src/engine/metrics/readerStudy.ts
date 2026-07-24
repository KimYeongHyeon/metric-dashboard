import type {
  BinaryClass,
  ReaderStudyReading,
  ReaderStudyState,
} from "../../types/engine";

export type ReaderCondition = "unaided" | "assisted";

export interface ReaderConditionMetrics {
  sensitivity: number;
  specificity: number;
  accuracy: number;
  meanTimeSec: number;
  meanWorkload: number;
}

export interface ReaderTransitionMetrics {
  corrected: number;
  inducedErrors: number;
  correctionRate: number;
  automationBiasRate: number;
  acceptanceRate: number;
  observedAgreement: number;
  cohenKappa: number;
}

const ratio = (numerator: number, denominator: number): number =>
  denominator === 0 ? Number.NaN : numerator / denominator;

const mean = (values: readonly number[]): number =>
  values.length === 0
    ? Number.NaN
    : values.reduce((sum, value) => sum + value, 0) / values.length;

function decision(reading: ReaderStudyReading, condition: ReaderCondition): BinaryClass {
  return condition === "unaided" ? reading.unaided : reading.assisted;
}

export function readerConditionMetrics(
  state: ReaderStudyState,
  condition: ReaderCondition,
): ReaderConditionMetrics {
  let tp = 0;
  let tn = 0;
  let fp = 0;
  let fn = 0;

  for (const reading of state.readings) {
    const predicted = decision(reading, condition);
    if (reading.actual === "positive") {
      if (predicted === "positive") tp += 1;
      else fn += 1;
    } else {
      if (predicted === "negative") tn += 1;
      else fp += 1;
    }
  }

  return {
    sensitivity: ratio(tp, tp + fn),
    specificity: ratio(tn, tn + fp),
    accuracy: ratio(tp + tn, state.readings.length),
    meanTimeSec: mean(state.readings.map((reading) =>
      condition === "unaided" ? reading.unaidedTimeSec : reading.assistedTimeSec)),
    meanWorkload: mean(state.readings.map((reading) =>
      condition === "unaided" ? reading.unaidedWorkload : reading.assistedWorkload)),
  };
}

export function readerTransitionMetrics(
  state: ReaderStudyState,
): ReaderTransitionMetrics {
  let corrected = 0;
  let inducedErrors = 0;
  let unaidedErrors = 0;
  let unaidedCorrect = 0;
  let disagreements = 0;
  let accepted = 0;
  let assistedAiMatches = 0;
  let assistedPositive = 0;
  let aiPositive = 0;

  for (const reading of state.readings) {
    const wasCorrect = reading.unaided === reading.actual;
    const isCorrect = reading.assisted === reading.actual;
    if (wasCorrect) {
      unaidedCorrect += 1;
      if (!isCorrect) inducedErrors += 1;
    } else {
      unaidedErrors += 1;
      if (isCorrect) corrected += 1;
    }

    if (reading.unaided !== reading.ai) {
      disagreements += 1;
      if (reading.assisted === reading.ai) accepted += 1;
    }
    if (reading.assisted === reading.ai) assistedAiMatches += 1;
    if (reading.assisted === "positive") assistedPositive += 1;
    if (reading.ai === "positive") aiPositive += 1;
  }

  const n = state.readings.length;
  const observedAgreement = ratio(assistedAiMatches, n);
  const assistedPositiveRate = ratio(assistedPositive, n);
  const aiPositiveRate = ratio(aiPositive, n);
  const expectedAgreement =
    assistedPositiveRate * aiPositiveRate +
    (1 - assistedPositiveRate) * (1 - aiPositiveRate);
  const cohenKappa = Number.isFinite(observedAgreement) && expectedAgreement !== 1
    ? (observedAgreement - expectedAgreement) / (1 - expectedAgreement)
    : Number.NaN;

  return {
    corrected,
    inducedErrors,
    correctionRate: ratio(corrected, unaidedErrors),
    automationBiasRate: ratio(inducedErrors, unaidedCorrect),
    acceptanceRate: ratio(accepted, disagreements),
    observedAgreement,
    cohenKappa,
  };
}

export function readerCaseCounts(state: ReaderStudyState): {
  readers: number;
  cases: number;
  observations: number;
} {
  return {
    readers: new Set(state.readings.map((reading) => reading.readerId)).size,
    cases: new Set(state.readings.map((reading) => reading.caseId)).size,
    observations: state.readings.length,
  };
}
