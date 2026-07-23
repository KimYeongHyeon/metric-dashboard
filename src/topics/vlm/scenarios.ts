import type { EngineState } from "../../types/engine";
import type { Scenario } from "../../types/topic";
import { VLM_PRESETS } from "./presets";

const EMPTY_GEOMETRY: Omit<EngineState, "vlmRetrieval"> = {
  grid: { width: 1, height: 1, spacingMm: [1, 1] },
  gt: [],
  predictions: [],
  policy: { emptyDice: "one", emptyDistance: "undefined" },
};

const state = (index: number): EngineState => ({
  ...EMPTY_GEOMETRY,
  vlmRetrieval: VLM_PRESETS[index]!.state,
});

export const vlmScenarios: Scenario[] = [
  {
    id: "first-hit-vs-coverage",
    title: "First usable caption vs top-K coverage",
    clinical: {
      situation: "Retrieving prior captions for a radiology image query",
      modality: "Chest X-ray + report text",
      atStake: "The first visible result and the coverage of alternative relevant captions support different workflows.",
      consequence: "A short review queue and a broader candidate pool can select different rankings.",
    },
    state: state(0),
    teachingPoint:
      "Prediction A puts a partly relevant caption first, so Recall@1, MRR, and top-1 CLIPScore lead on A. Prediction B delays its first hit but places more relevant captions in the top three, so Recall@3, AP, and nDCG lead on B.",
    reference: "Source PPTX slide 3: Recall@K, MRR, mAP, and nDCG for image–text alignment.",
  },
  {
    id: "similarity-vs-assertion",
    title: "Embedding similarity vs negation",
    clinical: {
      situation: "Ranking captions for a chest X-ray with no pneumothorax",
      modality: "Chest X-ray + generated caption",
      atStake: "A caption can share nearly every concept token while reversing the assertion.",
      consequence: "Embedding compatibility and relevance judgments can move in opposite directions.",
    },
    state: state(1),
    teachingPoint:
      "Prediction A ranks the negation-flipped caption first and leads on the illustrative top-1 CLIPScore. Prediction B places assertion-aligned captions first and leads on the relevance-based rows.",
    reference:
      "Source PPTX slides 3 and 6; CLIPScore: Hessel et al., EMNLP 2021.",
  },
  {
    id: "exact-vs-many-relevant",
    title: "Exact top-1 vs several acceptable captions",
    clinical: {
      situation: "A report image supports several acceptable paraphrases",
      modality: "Serial chest X-ray + report text",
      atStake: "One exact caption and several clinically aligned paraphrases may all be useful retrieval results.",
      consequence: "Top-1 similarity and relevant-item coverage emphasize different ranking behavior.",
    },
    state: state(2),
    teachingPoint:
      "Prediction A places the exact caption first and leads on top-1 CLIPScore. Prediction B groups more relevant paraphrases near the top and leads on Recall@3, AP, and nDCG.",
    reference: "Source PPTX slide 3: multi-relevant ranking quality with mAP and nDCG.",
  },
];
