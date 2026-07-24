/**
 * Plain-language meaning for a metric, keyed by MetricRow.key.
 *
 * Each entry is a short, descriptive sentence that explains *what the metric
 * measures* — never whether a value is good or bad. This supports the dashboard
 * thesis that no single number is "good" or "bad" in isolation: descriptions
 * stay neutral and factual, with no quality grade words.
 */

import type { Lang } from "../../i18n/LanguageContext";

/** Short bilingual descriptions per metric key; unknown keys resolve to "". */
const METRIC_MEANINGS: Record<string, Record<Lang, string>> = {
  dice: {
    ko: "예측과 정답의 겹침 정도",
    en: "Overlap between prediction and ground truth",
  },
  iou: {
    ko: "예측과 정답의 교집합 대비 합집합 비율",
    en: "Intersection over union of prediction and ground truth",
  },
  sensitivity: {
    ko: "정답 중 검출한 비율",
    en: "Fraction of ground-truth region that was detected",
  },
  precision: {
    ko: "예측 중 실제로 정답인 비율",
    en: "Fraction of predicted region that is correct",
  },
  specificity: {
    ko: "실제 음성 중 음성으로 걸러낸 비율",
    en: "Fraction of actual negatives rejected",
  },
  ppv: {
    ko: "예측 양성 중 실제 양성의 비율",
    en: "Fraction of predicted positives that are actual positives",
  },
  npv: {
    ko: "예측 음성 중 실제 음성의 비율",
    en: "Fraction of predicted negatives that are actual negatives",
  },
  accuracy: {
    ko: "전체 사례 중 맞춘 비율",
    en: "Fraction of all cases labeled correctly",
  },
  balancedAccuracy: {
    ko: "민감도와 특이도의 평균",
    en: "Average of sensitivity and specificity",
  },
  f1: {
    ko: "Precision과 Recall의 조화평균",
    en: "Harmonic mean of precision and recall",
  },
  auroc: {
    ko: "ROC 곡선 아래 면적",
    en: "Area under the ROC curve",
  },
  ap: {
    ko: "PR 순위 곡선의 평균 precision 요약",
    en: "Average precision summary of the PR ranking curve",
  },
  nsd: {
    ko: "허용 오차 내 경계 일치 정도(표면 Dice)",
    en: "Boundary agreement within a tolerance (surface Dice)",
  },
  hd95: {
    ko: "최악에 가까운 경계 거리(95퍼센타일)",
    en: "Near-worst-case boundary distance (95th percentile)",
  },
  assd: {
    ko: "경계 간 평균 거리",
    en: "Average distance between boundaries",
  },
  volRel: {
    ko: "정답 대비 예측 부피의 상대 차이",
    en: "Relative difference in volume versus ground truth",
  },
  bleu1: {
    ko: "candidate token 중 reference와 겹치는 비율",
    en: "Candidate-token precision against the reference",
  },
  rougeL: {
    ko: "reference 순서가 candidate에서 얼마나 회수되는지",
    en: "Reference-token recall using the longest common subsequence",
  },
  meteor: {
    ko: "동의어 정규화 후 precision/recall 균형",
    en: "Precision/recall balance after light synonym normalization",
  },
  bertScore: {
    ko: "contextual token similarity를 흉내 낸 token-level proxy",
    en: "Token-level proxy for contextual similarity",
  },
  rateScore: {
    ko: "의료 entity와 present/absent assertion 연결 일치",
    en: "Medical entity plus present/absent assertion alignment",
  },
  chexbertF1: {
    ko: "추출된 finding label이 reference와 맞는 정도",
    en: "Extracted finding-label agreement with the reference",
  },
  srrBertF1: {
    ko: "더 넓은 label vocabulary와 단순 속성을 보는 proxy",
    en: "Proxy for broader labels plus simple attributes",
  },
  radGraphF1: {
    ko: "entity, assertion, laterality, temporal relation 일치",
    en: "Entity, assertion, laterality, and temporal-relation agreement",
  },
  greenErrors: {
    ko: "false finding, omission, assertion/location/change 오류 개수",
    en: "Count of false finding, omission, assertion, location, and change errors",
  },
  crimsonWeightedErrors: {
    ko: "오류 종류에 가중치를 둔 patient-safety proxy",
    en: "Patient-safety proxy with simple error-type weights",
  },
  lexicalOverlap: {
    ko: "reference와 candidate의 표면 단어 겹침",
    en: "Surface token overlap between reference and candidate",
  },
  findingF1: {
    ko: "finding 단위가 reference와 맞는 정도",
    en: "Matches report findings regardless of exact wording",
  },
  assertionF1: {
    ko: "finding의 present/absent 상태까지 맞는 정도",
    en: "Matches whether each finding is present or absent",
  },
  lateralityF1: {
    ko: "right/left/bilateral 같은 좌우 정보 일치",
    en: "Compares right, left, and bilateral laterality cues",
  },
  temporalF1: {
    ko: "improved/worsened/stable 같은 변화 방향 일치",
    en: "Compares temporal change cues such as improved, worsened, or stable",
  },
  safetyErrors: {
    ko: "없는 소견 생성, 소견 누락, assertion 뒤집힘의 개수",
    en: "Counts false findings, omissions, and assertion flips",
  },
  vlmRecallAt1: {
    ko: "첫 번째 순위 안에서 회수한 관련 영상 비율",
    en: "Fraction of relevant images retrieved within the first rank",
  },
  vlmRecallAt3: {
    ko: "상위 3개에서 회수한 전체 관련 영상의 비율",
    en: "Fraction of all relevant images retrieved within the top three",
  },
  vlmMrr: {
    ko: "첫 관련 영상 순위의 역수",
    en: "Reciprocal rank of the first relevant item",
  },
  vlmAveragePrecision: {
    ko: "관련 영상이 나타날 때마다의 precision 평균",
    en: "Mean precision at each relevant-item rank",
  },
  vlmNdcgAt3: {
    ko: "상위 3개에서 relevance 등급을 반영한 순위 품질",
    en: "Graded relevance ordering within the top three",
  },
  vlmClipScore: {
    ko: "첫 영상과 query embedding의 코사인 유사도 기반 점수",
    en: "Cosine-similarity score for the top image and query embeddings",
  },
  fid: {
    ko: "실제·생성 특징의 평균과 공분산 차이",
    en: "Difference in means and covariances of real and generated features",
  },
  kid: {
    ko: "실제·생성 특징 사이의 unbiased kernel discrepancy 추정치",
    en: "Unbiased kernel discrepancy estimate between real and generated features",
  },
  generativePrecision: {
    ko: "생성 sample 중 reference 지지집합 안에 놓인 비율",
    en: "Fraction of generated samples inside the reference support",
  },
  generativeRecall: {
    ko: "reference sample 중 생성 지지집합이 덮는 비율",
    en: "Fraction of reference samples covered by generated support",
  },
  readerSensitivity: {
    ko: "실제 양성 증례 중 양성으로 판단한 비율",
    en: "Fraction of positive cases read as positive",
  },
  readerSpecificity: {
    ko: "실제 음성 증례 중 음성으로 판단한 비율",
    en: "Fraction of negative cases read as negative",
  },
  readerAccuracy: {
    ko: "전체 paired observation 중 정답과 일치한 비율",
    en: "Fraction of paired observations matching the reference",
  },
  readerTime: {
    ko: "판독자×증례 관측의 평균 판독시간",
    en: "Mean reading time across reader-by-case observations",
  },
  readerWorkload: {
    ko: "판독자×증례 관측의 평균 주관적 workload",
    en: "Mean subjective workload across reader-by-case observations",
  },
};

/**
 * The plain-language meaning of a metric in the active language.
 *
 * @param key - The metric row key (e.g. "dice", "hd95").
 * @param lang - The active UI language.
 * @returns A short descriptive sentence, or "" for an unknown key.
 */
export function metricMeaning(key: string, lang: Lang): string {
  return METRIC_MEANINGS[key]?.[lang] ?? "";
}
