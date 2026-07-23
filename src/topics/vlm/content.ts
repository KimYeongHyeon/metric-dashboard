import type { EngineState } from "../../types/engine";
import type { LearnContent, MiniSimConfig } from "../../types/topic";

const SIM_STATE: EngineState = {
  grid: { width: 1, height: 1, spacingMm: [1, 1] },
  gt: [],
  predictions: [],
  policy: { emptyDice: "one", emptyDistance: "undefined" },
};

function miniSim(kind: string, spotlightMetric: string): MiniSimConfig {
  return { kind, spotlightMetric, initialState: SIM_STATE };
}

export const vlmLearn: LearnContent = {
  intro:
    "Image–text alignment asks whether a VLM places an image and its matching text near each other. Retrieval metrics disagree because some observe the first relevant result, some cover every relevant caption, some preserve graded relevance, and CLIPScore observes embedding compatibility without a reference caption.",
  sections: [
    {
      id: "recall-at-k",
      title: "Recall@K",
      formula: "\\mathrm{Recall@K}=\\frac{|\\mathrm{relevant}\\cap\\mathrm{topK}|}{|\\mathrm{relevant}|}",
      meaning:
        "Recall@K observes how much relevant material appears before cutoff K. With one correct pair per query, it becomes the fraction of queries whose correct pair appears in the top K.",
      features: [
        "Directly reflects whether a downstream user sees a relevant item within a fixed result budget.",
        "Easy to report at several cutoffs such as Recall@1, Recall@5, and Recall@10.",
        "Makes top-K coverage visible without rewarding items below the cutoff.",
      ],
      caveats: [
        "It ignores ordering inside the top K.",
        "The cutoff must match the use case; Recall@10 can hide a weak first result.",
        "Single-positive and multi-relevant datasets use slightly different recall conventions.",
      ],
      figure: "vlm-recall-at-k",
      complements: "Pair Recall@K with MRR for first-hit position and nDCG for graded ordering.",
    },
    {
      id: "mrr",
      title: "MRR",
      formula: "\\mathrm{MRR}=\\frac{1}{|Q|}\\sum_{q\\in Q}\\frac{1}{\\mathrm{rank}_q^{\\mathrm{first\\ relevant}}}",
      meaning:
        "MRR observes the position of the first relevant result. Moving one relevant caption from rank 3 to rank 1 changes MRR even if total coverage stays fixed.",
      features: [
        "Matches workflows where the first usable result dominates the experience.",
        "Strongly discounts late first hits.",
        "Simple to inspect query by query through reciprocal rank.",
      ],
      caveats: [
        "It ignores every relevant item after the first.",
        "A partly relevant first result can dominate unless relevance is binarized carefully.",
        "Ties and duplicate candidates need a declared ranking policy.",
      ],
      figure: "vlm-mrr",
      miniSim: miniSim("vlm-first-hit", "MRR"),
      complements: "Pair MRR with mAP when retrieving all relevant captions matters.",
    },
    {
      id: "map",
      title: "mAP",
      formula: "\\mathrm{mAP}=\\frac{1}{|Q|}\\sum_q\\frac{1}{R_q}\\sum_{k=1}^{N}P_q(k)\\,\\mathrm{rel}_q(k)",
      meaning:
        "mAP averages precision at each relevant rank, then averages AP across queries. It observes the placement of every relevant item rather than only the first one.",
      features: [
        "Rewards rankings that keep relevant items concentrated near the top.",
        "Uses every binary relevance judgment in the ranked list.",
        "Separates a single early hit from sustained precision across relevant results.",
      ],
      caveats: [
        "Binary relevance discards degrees of usefulness.",
        "Queries with different numbers of relevant items contribute equally after per-query averaging.",
        "Missing or incomplete relevance annotations can distort AP.",
      ],
      figure: "vlm-map",
      complements: "Pair mAP with nDCG when exact and partially acceptable captions should count differently.",
    },
    {
      id: "ndcg",
      title: "nDCG",
      formula: "\\mathrm{nDCG@K}=\\frac{\\sum_{i=1}^{K}\\frac{2^{rel_i}-1}{\\log_2(i+1)}}{\\mathrm{IDCG@K}}",
      meaning:
        "nDCG observes graded relevance and rank discount. An exact caption at rank 1 contributes more than a partially relevant caption at the same rank.",
      features: [
        "Preserves multiple relevance grades instead of flattening them to relevant or not relevant.",
        "Discounts late results smoothly.",
        "Normalization makes different queries comparable on a 0-to-1 scale.",
      ],
      caveats: [
        "Results depend on how relevance grades are defined.",
        "Gain and discount choices are conventions rather than clinical facts.",
        "Sparse judgments can make the ideal ranking uncertain.",
      ],
      figure: "vlm-ndcg",
      miniSim: miniSim("vlm-graded-order", "nDCG"),
      complements: "Pair nDCG with Recall@K so graded order and retrieval coverage remain separate.",
    },
    {
      id: "clipscore",
      title: "CLIPScore",
      formula: "\\mathrm{CLIPScore}=2.5\\,\\max(\\cos(\\mathbf{v}_{image},\\mathbf{v}_{text}),0)",
      meaning:
        "CLIPScore observes image–caption compatibility through CLIP embedding cosine similarity. It can score a candidate without a reference caption.",
      features: [
        "Reference-free once image and caption embeddings exist.",
        "Responds to cross-modal compatibility rather than only text-to-text overlap.",
        "Useful beside retrieval metrics when generated captions are evaluated directly.",
      ],
      caveats: [
        "The encoder, preprocessing, and model version are part of the metric.",
        "Global embedding similarity can miss negation, small objects, and fine-grained clinical contradictions.",
        "The Playground uses supplied teaching vectors; it does not run a CLIP model.",
      ],
      figure: "vlm-clipscore",
      miniSim: miniSim("vlm-embedding-angle", "CLIPScore"),
      complements:
        "Pair CLIPScore with task-specific factuality, visual-dependency ablations, and human review.",
    },
  ],
  complementarity: {
    intro:
      "Alignment metrics observe different units: cutoff coverage, first hit, all binary-relevant ranks, graded relevance, or embedding compatibility.",
    pairs: [
      {
        blindMetric: "MRR · Recall@K",
        blindSpot: "A first hit or cutoff can ignore how the remaining relevant captions are ordered.",
        caughtBy: "mAP · nDCG",
      },
      {
        blindMetric: "CLIPScore",
        blindSpot: "Global embedding compatibility can stay high across a negation or attribute swap.",
        caughtBy: "POPE-style probing, visual-dependency ablations, task-specific factuality checks",
      },
    ],
    benchmarks: [
      {
        name: "Image–text retrieval",
        task: "Rank matching images or captions",
        combination: "Recall@K + MRR or mAP + nDCG",
        perspective: "First hit, coverage, binary precision, and graded order",
      },
      {
        name: "Caption compatibility",
        task: "Reference-free image caption evaluation",
        combination: "CLIPScore + factuality checks + human review",
        perspective: "Cross-modal compatibility without treating it as total correctness",
      },
    ],
  },
};
