import type { SynthesisComparisonState, Vec2 } from "../../types/engine";

export interface SynthesisPreset {
  id: string;
  label: string;
  labelKo: string;
  description: string;
  descriptionKo: string;
  state: SynthesisComparisonState;
}

const BIMODAL_REFERENCE: Vec2[] = [
  [0.18, 0.2],
  [0.24, 0.18],
  [0.2, 0.26],
  [0.72, 0.74],
  [0.8, 0.72],
  [0.76, 0.82],
];

const BROAD_REFERENCE: Vec2[] = [
  [0.16, 0.18],
  [0.22, 0.16],
  [0.18, 0.24],
  [0.26, 0.22],
  [0.7, 0.76],
  [0.78, 0.7],
  [0.82, 0.78],
  [0.74, 0.84],
];

export const SYNTH_PRESETS: readonly SynthesisPreset[] = [
  {
    id: "mode-collapse",
    label: "Mode collapse",
    labelKo: "모드 붕괴",
    description:
      "A stays inside one reference mode; B covers both modes and also places samples between or beyond them.",
    descriptionKo:
      "A는 한 reference mode 안에 머물고, B는 두 mode를 덮는 대신 중간과 바깥에도 sample을 둡니다.",
    state: {
      reference: BIMODAL_REFERENCE,
      samplesA: [
        [0.19, 0.2],
        [0.22, 0.19],
        [0.2, 0.23],
        [0.23, 0.22],
        [0.21, 0.21],
        [0.18, 0.24],
      ],
      samplesB: [
        [0.18, 0.2],
        [0.24, 0.18],
        [0.72, 0.74],
        [0.8, 0.72],
        [0.5, 0.5],
        [0.95, 0.2],
      ],
      k: 1,
    },
  },
  {
    id: "outliers-vs-shift",
    label: "Outliers vs shift",
    labelKo: "이상점과 이동",
    description:
      "A includes every reference point plus two outliers; B keeps the shape but shifts the whole sample cloud.",
    descriptionKo:
      "A는 reference 전체와 이상점 두 개를 포함하고, B는 분포 모양을 유지한 채 sample cloud 전체를 이동합니다.",
    state: {
      reference: BIMODAL_REFERENCE,
      samplesA: [...BIMODAL_REFERENCE, [0.05, 0.95], [0.95, 0.05]],
      samplesB: BIMODAL_REFERENCE.map(([x, y]) => [x + 0.08, y - 0.08]),
      k: 1,
    },
  },
  {
    id: "bridge-vs-edge",
    label: "Bridge vs missed edge",
    labelKo: "중간 연결과 끝단 누락",
    description:
      "A spans the full diagonal with unsupported bridge samples; B stays on the modes but leaves one reference edge uncovered.",
    descriptionKo:
      "A는 두 mode 사이를 unsupported sample로 연결하고, B는 mode 안에 머물지만 reference 끝단 하나를 덮지 못합니다.",
    state: {
      reference: BROAD_REFERENCE,
      samplesA: [
        [0.12, 0.12],
        [0.28, 0.28],
        [0.4, 0.4],
        [0.58, 0.58],
        [0.72, 0.72],
        [0.88, 0.88],
      ],
      samplesB: [
        [0.16, 0.18],
        [0.22, 0.16],
        [0.18, 0.24],
        [0.7, 0.76],
        [0.78, 0.7],
        [0.82, 0.78],
      ],
      k: 1,
    },
  },
  {
    id: "finite-sample",
    label: "Finite-sample estimate",
    labelKo: "소표본 추정",
    description:
      "A matches the first two moments with bridge samples; B covers each mode but changes their relative weight.",
    descriptionKo:
      "A는 bridge sample로 1·2차 moment를 맞추고, B는 각 mode를 덮지만 mode별 표본 비중이 다릅니다.",
    state: {
      reference: BROAD_REFERENCE,
      samplesA: [
        [0.12, 0.12],
        [0.28, 0.28],
        [0.4, 0.4],
        [0.58, 0.58],
        [0.72, 0.72],
        [0.88, 0.88],
      ],
      samplesB: [
        [0.16, 0.18],
        [0.22, 0.16],
        [0.18, 0.24],
        [0.26, 0.22],
        [0.7, 0.76],
        [0.78, 0.7],
      ],
      k: 1,
    },
  },
];

export function cloneSynthesisState(
  state: SynthesisComparisonState,
): SynthesisComparisonState {
  return {
    reference: state.reference.map((point) => [...point] as Vec2),
    samplesA: state.samplesA.map((point) => [...point] as Vec2),
    samplesB: state.samplesB.map((point) => [...point] as Vec2),
    k: state.k,
  };
}
