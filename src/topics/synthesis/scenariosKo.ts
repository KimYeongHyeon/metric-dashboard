import type { Scenario } from "../../types/topic";
import { presetState } from "./scenarioData";

export const synthesisScenariosKo: Scenario[] = [
  {
    id: "rare-lesion-mode-coverage",
    title: "희귀 병변 생성: 한 mode가 덮이지 않는 경우",
    clinical: {
      situation: "알고리즘 개발용 조영증강 병변 합성 코호트",
      modality: "뇌 MRI generation",
      atStake: "합성 세트가 흔한 병변과 희귀 병변의 형태를 함께 표현해야 합니다.",
      consequence: "sample이 한 reference mode 가까이에만 머물면 다른 mode가 비어 있을 수 있습니다.",
    },
    state: presetState("mode-collapse"),
    teachingPoint:
      "A는 Generative Precision에서, B는 FID·KID·Generative Recall에서 앞섭니다. fidelity와 coverage가 서로 다른 sample을 가리킵니다.",
    reference:
      "PPT 11–12, 16–17번 슬라이드; Kynkäänniemi et al., NeurIPS 2019.",
  },
  {
    id: "screening-off-support",
    title: "합성 screening 코호트: 이상점과 일관된 이동",
    clinical: {
      situation: "합성 영상을 screening 학습 세트에 추가하는 상황",
      modality: "흉부 X-ray generation",
      atStake: "support coverage와 off-manifold sample이 모두 downstream cohort를 바꿀 수 있습니다.",
      consequence: "소수의 unsupported sample과 일관된 feature shift는 요약값에 서로 다르게 반영됩니다.",
    },
    state: presetState("outliers-vs-shift"),
    teachingPoint:
      "이 소표본에서는 B가 FID에서, A가 KID와 두 support metric에서 앞섭니다. estimator와 support 정의를 결과와 함께 밝혀야 합니다.",
    reference: "PPT 16–17번 슬라이드; Bińkowski et al., ICLR 2018.",
  },
  {
    id: "translation-bridge",
    title: "Unpaired translation: 실제 mode 사이의 bridge",
    clinical: {
      situation: "paired GT가 없는 source-to-target modality translation",
      modality: "CT-to-MR translation",
      atStake: "target appearance를 맞추는 과정에서 unsupported anatomy가 생기지 않아야 합니다.",
      consequence: "global moment가 가까워도 reference mode 사이에 sample이 놓일 수 있습니다.",
    },
    state: presetState("bridge-vs-edge"),
    teachingPoint:
      "A는 Generative Recall에서, B는 FID·KID·Generative Precision에서 앞섭니다. scatter가 scalar moment에 압축된 bridge sample을 드러냅니다.",
    reference: "PPT 13, 16, 18, 24번 슬라이드.",
  },
  {
    id: "small-sample-kid",
    title: "작은 validation batch: FID와 KID의 분리",
    clinical: {
      situation: "작은 held-out batch에서 두 restoration 모델을 비교하는 상황",
      modality: "저자장-고자장 MRI synthesis",
      atStake: "검토할 실패 사례의 우선순위를 finite-sample estimate로 정합니다.",
      consequence: "unbiased KID 추정값은 음수가 될 수 있고 support metric과 다른 순위를 낼 수 있습니다.",
    },
    state: presetState("finite-sample"),
    teachingPoint:
      "A는 FID·KID·Generative Recall에서, B는 Generative Precision에서 앞섭니다. sample 수와 estimator convention도 결과의 일부입니다.",
    reference:
      "PPT 11–12, 18번 슬라이드; Chong & Forsyth, CVPR 2020.",
  },
];
