import type {
  BinaryClass,
  EngineState,
  ReaderStudyReading,
  ReaderStudyState,
} from "../../types/engine";

export interface ReaderStudyPreset {
  id: string;
  label: string;
  labelKo: string;
  description: string;
  descriptionKo: string;
  state: EngineState;
}

const DEFAULT_POLICY = {
  emptyDice: "one" as const,
  emptyDistance: "undefined" as const,
};

export function readerStudyEngineState(readings: ReaderStudyReading[]): EngineState {
  return {
    grid: { width: 1, height: 1, spacingMm: [1, 1] },
    gt: [],
    predictions: [],
    readerStudy: { readings },
    policy: DEFAULT_POLICY,
  };
}

export function cloneReaderStudyState(state: ReaderStudyState): ReaderStudyState {
  return { readings: state.readings.map((reading) => ({ ...reading })) };
}

function reading(
  readerId: string,
  caseId: string,
  actual: BinaryClass,
  ai: BinaryClass,
  unaided: BinaryClass,
  assisted: BinaryClass,
  unaidedTimeSec: number,
  assistedTimeSec: number,
  unaidedWorkload: number,
  assistedWorkload: number,
): ReaderStudyReading {
  return {
    readerId,
    caseId,
    actual,
    ai,
    unaided,
    assisted,
    unaidedTimeSec,
    assistedTimeSec,
    unaidedWorkload,
    assistedWorkload,
  };
}

const balancedAssistance = [
  reading("R1", "C1", "positive", "positive", "negative", "positive", 58, 38, 68, 45),
  reading("R1", "C2", "positive", "negative", "positive", "negative", 52, 36, 62, 44),
  reading("R1", "C3", "negative", "negative", "negative", "negative", 42, 31, 50, 38),
  reading("R1", "C4", "negative", "positive", "negative", "positive", 46, 30, 52, 43),
  reading("R2", "C1", "positive", "positive", "negative", "positive", 62, 43, 72, 50),
  reading("R2", "C2", "positive", "negative", "positive", "positive", 48, 35, 58, 42),
  reading("R2", "C3", "negative", "negative", "positive", "negative", 50, 34, 64, 40),
  reading("R2", "C4", "negative", "positive", "negative", "positive", 44, 29, 48, 36),
];

const sensitivitySpecificityTradeoff = [
  reading("R1", "C1", "positive", "positive", "negative", "positive", 54, 34, 62, 42),
  reading("R1", "C2", "positive", "positive", "positive", "positive", 48, 31, 55, 39),
  reading("R1", "C3", "negative", "positive", "negative", "positive", 46, 29, 52, 38),
  reading("R1", "C4", "negative", "negative", "negative", "negative", 43, 28, 49, 36),
  reading("R2", "C1", "positive", "positive", "negative", "positive", 59, 39, 69, 47),
  reading("R2", "C2", "positive", "positive", "positive", "positive", 50, 33, 57, 41),
  reading("R2", "C3", "negative", "positive", "negative", "positive", 51, 32, 60, 44),
  reading("R2", "C4", "negative", "negative", "negative", "negative", 45, 30, 51, 37),
];

const automationBias = [
  reading("R1", "C1", "positive", "positive", "negative", "positive", 60, 41, 70, 50),
  reading("R1", "C2", "positive", "negative", "positive", "negative", 50, 34, 58, 43),
  reading("R1", "C3", "negative", "positive", "negative", "positive", 45, 30, 52, 41),
  reading("R1", "C4", "negative", "negative", "positive", "negative", 52, 35, 64, 44),
  reading("R2", "C1", "positive", "positive", "negative", "positive", 64, 45, 74, 55),
  reading("R2", "C2", "positive", "negative", "positive", "negative", 48, 32, 56, 41),
  reading("R2", "C3", "negative", "positive", "negative", "positive", 47, 31, 54, 42),
  reading("R2", "C4", "negative", "negative", "negative", "negative", 42, 28, 48, 36),
];

const readerHeterogeneity = [
  reading("R1", "C1", "positive", "positive", "negative", "positive", 68, 40, 78, 48),
  reading("R1", "C2", "positive", "positive", "negative", "positive", 63, 38, 73, 45),
  reading("R1", "C3", "negative", "negative", "positive", "negative", 57, 36, 69, 43),
  reading("R1", "C4", "negative", "negative", "negative", "negative", 48, 30, 58, 37),
  reading("R2", "C1", "positive", "positive", "positive", "positive", 39, 37, 42, 43),
  reading("R2", "C2", "positive", "negative", "positive", "negative", 41, 39, 45, 47),
  reading("R2", "C3", "negative", "positive", "negative", "positive", 36, 35, 40, 44),
  reading("R2", "C4", "negative", "negative", "negative", "positive", 34, 33, 38, 41),
];

export const READER_STUDY_PRESETS: ReaderStudyPreset[] = [
  {
    id: "balanced-assistance",
    label: "Corrections with one new false positive",
    labelKo: "교정과 새 위양성이 함께 생김",
    description:
      "Assistance raises sensitivity and reduces time, while specificity moves in the other direction.",
    descriptionKo:
      "AI 보조 후 민감도와 시간은 한 방향으로 움직이지만 특이도는 반대 방향으로 움직입니다.",
    state: readerStudyEngineState(balancedAssistance),
  },
  {
    id: "sensitivity-specificity",
    label: "Sensitivity–specificity trade-off",
    labelKo: "민감도–특이도 절충",
    description:
      "A positive-leaning AI catches more positive cases while adding false-positive decisions.",
    descriptionKo:
      "양성 쪽으로 기운 AI가 양성 증례를 더 찾는 대신 위양성 판단도 늘립니다.",
    state: readerStudyEngineState(sensitivitySpecificityTradeoff),
  },
  {
    id: "automation-bias",
    label: "Corrections and automation bias",
    labelKo: "오류 교정과 automation bias",
    description:
      "Readers accept both correct and incorrect AI suggestions, so correction and induced-error rates rise together.",
    descriptionKo:
      "판독자가 맞는 AI 제안과 틀린 제안을 모두 수용해 오류 교정률과 새 오류율이 함께 올라갑니다.",
    state: readerStudyEngineState(automationBias),
  },
  {
    id: "reader-heterogeneity",
    label: "Reader-level heterogeneity",
    labelKo: "판독자별 효과 이질성",
    description:
      "One reader gains accuracy and speed, while another changes little or follows wrong suggestions.",
    descriptionKo:
      "한 판독자는 정확도와 시간이 개선되지만 다른 판독자는 변화가 작거나 틀린 제안을 따릅니다.",
    state: readerStudyEngineState(readerHeterogeneity),
  },
];

export function readerStudyPresetState(id: string): EngineState {
  const preset = READER_STUDY_PRESETS.find((item) => item.id === id);
  if (!preset) throw new Error(`Unknown reader-study preset: ${id}`);
  return {
    ...preset.state,
    readerStudy: cloneReaderStudyState(preset.state.readerStudy!),
  };
}
