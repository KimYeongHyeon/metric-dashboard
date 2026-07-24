import type { RiskPredictionState } from "../../types/engine";

export interface RiskPreset {
  readonly id: string;
  readonly label: string;
  readonly labelKo: string;
  readonly description: string;
  readonly descriptionKo: string;
  readonly state: RiskPredictionState;
}

export const RISK_PRESETS: readonly RiskPreset[] = [
  {
    id: "ranking-vs-calibration",
    label: "Ranking vs calibration",
    labelKo: "순위와 calibration",
    description:
      "A separates event order strongly; B keeps probabilities closer to the observed event rate.",
    descriptionKo:
      "A는 event 순서를 더 분명히 나누고, B는 예측 확률을 관측 빈도에 더 가깝게 둡니다.",
    state: {
      horizon: 5,
      threshold: 0.4,
      cases: [
        { id: "P1", eventTime: 1, eventObserved: true, riskA: 0.98, riskB: 0.62 },
        { id: "P2", eventTime: 2, eventObserved: true, riskA: 0.92, riskB: 0.52 },
        { id: "P3", eventTime: 4, eventObserved: true, riskA: 0.86, riskB: 0.72 },
        { id: "P4", eventTime: 7, eventObserved: true, riskA: 0.68, riskB: 0.38 },
        { id: "P5", eventTime: 9, eventObserved: false, riskA: 0.62, riskB: 0.32 },
        { id: "P6", eventTime: 6, eventObserved: false, riskA: 0.56, riskB: 0.28 },
        { id: "P7", eventTime: 3, eventObserved: false, riskA: 0.74, riskB: 0.48 },
        { id: "P8", eventTime: 8, eventObserved: true, riskA: 0.52, riskB: 0.22 },
      ],
    },
  },
  {
    id: "early-vs-late",
    label: "Early vs late events",
    labelKo: "이른 event와 늦은 event",
    description:
      "The selected horizon changes which cases are known positives, known negatives, or censored.",
    descriptionKo:
      "평가 horizon을 바꾸면 known positive·known negative·censored 구성이 달라집니다.",
    state: {
      horizon: 4,
      threshold: 0.35,
      cases: [
        { id: "P1", eventTime: 1, eventObserved: true, riskA: 0.88, riskB: 0.72 },
        { id: "P2", eventTime: 2, eventObserved: true, riskA: 0.76, riskB: 0.84 },
        { id: "P3", eventTime: 5, eventObserved: true, riskA: 0.64, riskB: 0.44 },
        { id: "P4", eventTime: 8, eventObserved: true, riskA: 0.52, riskB: 0.58 },
        { id: "P5", eventTime: 3, eventObserved: false, riskA: 0.48, riskB: 0.34 },
        { id: "P6", eventTime: 7, eventObserved: false, riskA: 0.36, riskB: 0.26 },
        { id: "P7", eventTime: 9, eventObserved: false, riskA: 0.24, riskB: 0.18 },
        { id: "P8", eventTime: 6, eventObserved: false, riskA: 0.18, riskB: 0.38 },
      ],
    },
  },
  {
    id: "threshold-utility",
    label: "Threshold utility",
    labelKo: "threshold utility",
    description:
      "Similar ranking can yield different net benefit at the action threshold.",
    descriptionKo:
      "순위가 비슷해도 action threshold에서 net benefit은 달라질 수 있습니다.",
    state: {
      horizon: 5,
      threshold: 0.3,
      cases: [
        { id: "P1", eventTime: 1, eventObserved: true, riskA: 0.72, riskB: 0.42 },
        { id: "P2", eventTime: 3, eventObserved: true, riskA: 0.64, riskB: 0.36 },
        { id: "P3", eventTime: 4, eventObserved: true, riskA: 0.58, riskB: 0.34 },
        { id: "P4", eventTime: 7, eventObserved: true, riskA: 0.44, riskB: 0.26 },
        { id: "P5", eventTime: 8, eventObserved: false, riskA: 0.38, riskB: 0.35 },
        { id: "P6", eventTime: 9, eventObserved: false, riskA: 0.34, riskB: 0.22 },
        { id: "P7", eventTime: 6, eventObserved: false, riskA: 0.28, riskB: 0.16 },
        { id: "P8", eventTime: 10, eventObserved: false, riskA: 0.22, riskB: 0.12 },
      ],
    },
  },
  {
    id: "subgroup-shift",
    label: "Subgroup shift",
    labelKo: "subgroup shift",
    description:
      "The pooled values hide that probability alignment differs between sites.",
    descriptionKo:
      "pooled 값만 보면 site별 probability alignment 차이가 가려집니다.",
    state: {
      horizon: 5,
      threshold: 0.4,
      cases: [
        { id: "A1", eventTime: 2, eventObserved: true, riskA: 0.95, riskB: 0.64, subgroup: "Site A" },
        { id: "A2", eventTime: 4, eventObserved: true, riskA: 0.90, riskB: 0.56, subgroup: "Site A" },
        { id: "A3", eventTime: 7, eventObserved: false, riskA: 0.70, riskB: 0.34, subgroup: "Site A" },
        { id: "A4", eventTime: 9, eventObserved: false, riskA: 0.60, riskB: 0.22, subgroup: "Site A" },
        { id: "B1", eventTime: 1, eventObserved: true, riskA: 0.98, riskB: 0.78, subgroup: "Site B" },
        { id: "B2", eventTime: 8, eventObserved: true, riskA: 0.75, riskB: 0.32, subgroup: "Site B" },
        { id: "B3", eventTime: 6, eventObserved: false, riskA: 0.65, riskB: 0.68, subgroup: "Site B" },
        { id: "B4", eventTime: 10, eventObserved: false, riskA: 0.55, riskB: 0.18, subgroup: "Site B" },
      ],
    },
  },
];
