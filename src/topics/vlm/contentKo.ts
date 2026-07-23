import type { LearnContent } from "../../types/topic";
import { vlmLearn } from "./content";

export const vlmLearnKo: LearnContent = {
  intro:
    "Image–text alignment는 VLM이 영상과 대응 텍스트를 같은 의미 공간에 가깝게 놓는지 묻습니다. 첫 relevant 결과, top-K coverage, 모든 relevant caption, graded relevance, embedding compatibility를 각각 보는 metric은 같은 ranking에서도 서로 다른 선두를 만들 수 있습니다.",
  sections: [
    {
      ...vlmLearn.sections[0]!,
      meaning:
        "Recall@K는 cutoff K 안에서 relevant item을 얼마나 회수했는지 봅니다. query마다 정답 pair가 하나라면 정답이 top K 안에 든 query의 비율이 됩니다.",
      features: [
        "사용자가 확인할 수 있는 결과 수가 정해진 retrieval workflow에 직접 대응합니다.",
        "Recall@1, Recall@5, Recall@10처럼 여러 cutoff를 함께 보고하기 쉽습니다.",
        "cutoff 밖 항목에 보상하지 않고 top-K coverage를 드러냅니다.",
      ],
      caveats: [
        "top K 내부의 순서는 구분하지 않습니다.",
        "cutoff는 사용 상황과 맞아야 하며 Recall@10만 보면 첫 결과의 위치가 가려질 수 있습니다.",
        "single-positive와 multi-relevant dataset은 recall convention이 조금 다릅니다.",
      ],
      complements: "Recall@K는 첫 적중 위치를 보는 MRR, graded order를 보는 nDCG와 함께 읽으세요.",
    },
    {
      ...vlmLearn.sections[1]!,
      meaning:
        "MRR은 첫 relevant 결과의 위치를 봅니다. 전체 coverage가 같아도 relevant caption 하나가 3위에서 1위로 이동하면 MRR이 변합니다.",
      features: [
        "첫 usable result가 경험을 좌우하는 workflow에 맞습니다.",
        "늦은 first hit를 reciprocal rank로 강하게 할인합니다.",
        "query별 reciprocal rank를 직접 확인하기 쉽습니다.",
      ],
      caveats: [
        "첫 relevant item 뒤의 나머지 관련 항목은 무시합니다.",
        "부분 관련 결과를 relevant로 볼지 정하는 기준이 결과를 좌우합니다.",
        "tie와 duplicate candidate 처리 규칙을 밝혀야 합니다.",
      ],
      complements: "모든 relevant caption의 위치가 중요하면 MRR을 mAP와 함께 보세요.",
    },
    {
      ...vlmLearn.sections[2]!,
      meaning:
        "mAP는 relevant item이 나타난 각 rank의 precision을 평균한 뒤 query별 AP를 다시 평균합니다. 첫 적중뿐 아니라 모든 relevant item의 배치를 봅니다.",
      features: [
        "relevant item을 상위권에 모으는 ranking에 반응합니다.",
        "ranked list의 모든 binary relevance judgment를 사용합니다.",
        "한 번의 early hit와 지속적인 relevant precision을 분리합니다.",
      ],
      caveats: [
        "binary relevance는 usefulness의 정도를 버립니다.",
        "relevant item 수가 다른 query도 per-query average 뒤에는 같은 비중으로 들어갑니다.",
        "불완전한 relevance annotation은 AP를 왜곡할 수 있습니다.",
      ],
      complements: "exact와 partially acceptable caption을 다르게 세려면 mAP를 nDCG와 함께 보세요.",
    },
    {
      ...vlmLearn.sections[3]!,
      meaning:
        "nDCG는 graded relevance와 rank discount를 함께 봅니다. 같은 rank라면 exact caption이 partially relevant caption보다 더 큰 gain을 냅니다.",
      features: [
        "relevant 여부를 하나로 뭉개지 않고 여러 relevance grade를 유지합니다.",
        "뒤쪽 결과를 부드럽게 할인합니다.",
        "ideal ranking으로 정규화해 query 간 0–1 비교가 가능합니다.",
      ],
      caveats: [
        "relevance grade를 어떻게 정의했는지에 따라 결과가 달라집니다.",
        "gain과 discount 선택은 clinical fact가 아니라 evaluation convention입니다.",
        "judgment가 sparse하면 ideal ranking도 불확실할 수 있습니다.",
      ],
      complements: "nDCG는 graded order를, Recall@K는 retrieval coverage를 보므로 함께 읽으세요.",
    },
    {
      ...vlmLearn.sections[4]!,
      meaning:
        "CLIPScore는 CLIP embedding의 cosine similarity로 image–caption compatibility를 봅니다. reference caption 없이 candidate를 평가할 수 있습니다.",
      features: [
        "image와 caption embedding이 있으면 reference-free로 계산할 수 있습니다.",
        "text-to-text overlap이 아니라 cross-modal compatibility에 반응합니다.",
        "생성 caption을 직접 평가할 때 retrieval metric과 함께 볼 수 있습니다.",
      ],
      caveats: [
        "encoder, preprocessing, model version도 metric 정의의 일부입니다.",
        "global embedding similarity는 negation, 작은 object, 세밀한 임상 contradiction을 놓칠 수 있습니다.",
        "Playground는 teaching vector를 사용하며 CLIP model inference를 실행하지 않습니다.",
      ],
      complements:
        "CLIPScore는 task-specific factuality, visual-dependency ablation, human review와 함께 읽으세요.",
    },
  ],
  complementarity: {
    intro:
      "Alignment metric은 cutoff coverage, first hit, 모든 binary-relevant rank, graded relevance, embedding compatibility처럼 서로 다른 단위를 봅니다.",
    pairs: [
      {
        blindMetric: "MRR · Recall@K",
        blindSpot: "첫 적중이나 cutoff만 보면 나머지 relevant caption의 순서가 가려집니다.",
        caughtBy: "mAP · nDCG",
      },
      {
        blindMetric: "CLIPScore",
        blindSpot: "global embedding compatibility는 negation이나 attribute swap에서도 높게 남을 수 있습니다.",
        caughtBy: "POPE-style probing, visual-dependency ablation, task-specific factuality check",
      },
    ],
    benchmarks: [
      {
        name: "Image–text retrieval",
        task: "matching image 또는 caption ranking",
        combination: "Recall@K + MRR 또는 mAP + nDCG",
        perspective: "first hit, coverage, binary precision, graded order",
      },
      {
        name: "Caption compatibility",
        task: "reference-free image caption evaluation",
        combination: "CLIPScore + factuality check + human review",
        perspective: "cross-modal compatibility를 total correctness로 오해하지 않기",
      },
    ],
  },
};
