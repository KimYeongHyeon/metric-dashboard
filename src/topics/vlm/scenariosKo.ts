import type { Scenario } from "../../types/topic";
import { vlmScenarios } from "./scenarios";

export const vlmScenariosKo: Scenario[] = [
  {
    ...vlmScenarios[0]!,
    title: "첫 usable caption 대 top-K coverage",
    clinical: {
      situation: "radiology image query로 이전 caption을 검색하는 상황",
      modality: "Chest X-ray + report text",
      atStake: "첫 화면의 결과와 여러 relevant caption의 coverage는 서로 다른 workflow를 지원합니다.",
      consequence: "짧은 review queue와 넓은 candidate pool은 다른 ranking을 선택할 수 있습니다.",
    },
    teachingPoint:
      "예측 A는 partially relevant caption을 첫 번째에 두어 Recall@1, MRR, top-1 CLIPScore에서 앞섭니다. 예측 B는 first hit이 늦지만 top 3에 더 많은 relevant caption을 두어 Recall@3, AP, nDCG에서 앞섭니다.",
    reference: "원본 PPTX slide 3: image–text alignment의 Recall@K, MRR, mAP, nDCG.",
  },
  {
    ...vlmScenarios[1]!,
    title: "Embedding similarity 대 negation",
    clinical: {
      situation: "기흉이 없는 CXR의 caption을 ranking하는 상황",
      modality: "Chest X-ray + generated caption",
      atStake: "대부분의 concept token이 같아도 assertion은 반대로 바뀔 수 있습니다.",
      consequence: "embedding compatibility와 relevance judgment가 반대 방향으로 움직일 수 있습니다.",
    },
    teachingPoint:
      "예측 A는 negation이 뒤집힌 caption을 첫 번째에 두어 illustrative top-1 CLIPScore에서 앞섭니다. 예측 B는 assertion이 정렬된 caption을 앞에 두어 relevance-based row에서 앞섭니다.",
    reference: "원본 PPTX slides 3, 6; CLIPScore: Hessel et al., EMNLP 2021.",
  },
  {
    ...vlmScenarios[2]!,
    title: "정확한 top-1 대 여러 acceptable caption",
    clinical: {
      situation: "하나의 report image에 여러 paraphrase가 허용되는 상황",
      modality: "Serial chest X-ray + report text",
      atStake: "exact caption 하나와 clinically aligned paraphrase 여러 개가 모두 유용할 수 있습니다.",
      consequence: "top-1 similarity와 relevant-item coverage가 서로 다른 ranking behavior를 강조합니다.",
    },
    teachingPoint:
      "예측 A는 exact caption을 첫 번째에 두어 top-1 CLIPScore에서 앞섭니다. 예측 B는 relevant paraphrase를 상위권에 모아 Recall@3, AP, nDCG에서 앞섭니다.",
    reference: "원본 PPTX slide 3: mAP와 nDCG로 보는 multi-relevant ranking quality.",
  },
];
