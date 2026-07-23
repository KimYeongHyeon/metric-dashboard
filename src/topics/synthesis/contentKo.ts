import type { LearnContent } from "../../types/topic";
import { presetState } from "./scenarioData";

export const synthesisLearnKo: LearnContent = {
  intro:
    "Image synthesis metric은 실제 이미지와 생성 이미지를 특징 공간으로 옮긴 뒤 두 분포를 비교합니다. FID와 KID는 전역 분포 차이를 요약하고, Generative Precision과 Generative Recall은 sample fidelity와 coverage를 분리합니다. 아래 2차원 특징은 통계를 직접 살펴보기 위한 교육용 표현이며, 임상 benchmark에서는 실제 encoder·전처리·표본 수·지지집합 규칙을 함께 명시해야 합니다.",
  sections: [
    {
      id: "fid",
      title: "FID — Fréchet Inception Distance",
      formula:
        "\\begin{aligned}\\mathrm{FID}&=\\lVert\\mu_r-\\mu_g\\rVert_2^2+\\mathrm{Tr}(\\Sigma_r+\\Sigma_g\\\\&\\quad-2(\\Sigma_r\\Sigma_g)^{1/2})\\end{aligned}",
      figure: "synth-fid",
      meaning:
        "FID는 실제 특징과 생성 특징에 각각 하나의 Gaussian을 적합하고 평균과 공분산의 차이를 비교합니다.",
      features: [
        "특징 평균의 이동과 공분산 변화에 반응합니다.",
        "각 sample cloud를 1·2차 moment로 압축해 큰 cohort를 간결하게 요약합니다.",
      ],
      caveats: [
        "서로 다른 multimodal 분포가 비슷한 평균과 공분산을 가질 수 있습니다.",
        "추정치는 표본 수에 의존하며 scale은 encoder와 전처리에 묶여 있습니다.",
        "일반적인 Inception encoder는 모든 의료영상 소견을 표현하도록 학습된 것이 아닙니다.",
      ],
      complements:
        "소표본 estimator를 볼 때 KID를, fidelity와 coverage를 나눌 때 Generative Precision/Recall을 함께 봅니다.",
      miniSim: {
        kind: "synth-feature-space",
        initialState: presetState("bridge-vs-edge"),
        spotlightMetric: "fid",
      },
    },
    {
      id: "kid",
      title: "KID — Kernel Inception Distance",
      formula:
        "\\begin{aligned}\\widehat{\\mathrm{KID}}&=\\frac{1}{m(m-1)}\\sum_{i\\ne j}k(x_i,x_j)\\\\&\\quad+\\frac{1}{n(n-1)}\\sum_{i\\ne j}k(y_i,y_j)\\\\&\\quad-\\frac{2}{mn}\\sum_{i,j}k(x_i,y_j)\\end{aligned}",
      figure: "synth-kid",
      meaning:
        "KID는 이미지 특징에 보통 3차 polynomial kernel을 적용하는 unbiased squared maximum mean discrepancy 추정치입니다.",
      features: [
        "집합 내부와 두 집합 사이의 모든 pairwise kernel similarity를 사용합니다.",
        "unbiased estimator이므로 유한 표본에서 값이 약간 음수가 될 수 있습니다.",
      ],
      caveats: [
        "음수 추정치는 표본 변동이며 모집단 거리가 음수라는 뜻이 아닙니다.",
        "kernel·encoder·전처리·표본 수를 값과 함께 보고해야 합니다.",
        "하나의 scalar discrepancy만으로는 어떤 mode나 소견이 빠졌는지 알 수 없습니다.",
      ],
      complements:
        "FID와 estimator 차이를 비교하고, 특징 공간 plot 또는 Generative Recall로 누락 mode를 확인합니다.",
      miniSim: {
        kind: "synth-feature-space",
        initialState: presetState("finite-sample"),
        spotlightMetric: "kid",
      },
    },
    {
      id: "generative-precision",
      title: "Generative Precision",
      formula:
        "\\mathrm{Precision}=\\frac{1}{|G|}\\sum_{g\\in G}\\mathbf{1}[g\\in\\widehat{\\mathcal M}_R]",
      figure: "synth-precision",
      meaning:
        "Generative Precision은 생성 특징 중 실제 특징의 이웃 기반 지지집합 안에 놓인 비율을 추정합니다.",
      features: [
        "지지집합 바깥의 생성 sample을 fidelity 측 실패 양상으로 드러냅니다.",
        "generator가 reference mode 하나에만 머물러도 높은 값을 유지할 수 있습니다.",
      ],
      caveats: [
        "특징 표현·이웃 규칙·k가 바뀌면 결과도 바뀝니다.",
        "Precision만으로 희귀 reference mode의 coverage를 확인할 수 없습니다.",
        "특징 공간 내부라는 사실은 해부학·병리 소견에 대한 전문가 검토를 대신하지 않습니다.",
      ],
      complements:
        "Generative Recall과 함께 읽습니다. Precision은 생성 sample의 위치를, Recall은 덮인 reference 영역을 묻습니다.",
      miniSim: {
        kind: "synth-feature-space",
        initialState: presetState("mode-collapse"),
        spotlightMetric: "generativePrecision",
      },
    },
    {
      id: "generative-recall",
      title: "Generative Recall",
      formula:
        "\\mathrm{Recall}=\\frac{1}{|R|}\\sum_{r\\in R}\\mathbf{1}[r\\in\\widehat{\\mathcal M}_G]",
      figure: "synth-recall",
      meaning:
        "Generative Recall은 실제 특징 중 생성 특징의 이웃 기반 지지집합이 덮는 비율을 추정합니다.",
      features: [
        "생성 집합이 분리된 reference mode를 누락하면 값이 낮아집니다.",
        "생성 sample이 reference 지지집합의 더 넓은 영역에 퍼지면 값이 올라갈 수 있습니다.",
      ],
      caveats: [
        "sample을 넓게 퍼뜨리면 coverage와 함께 unsupported sample도 늘 수 있습니다.",
        "작은 reference 집합에서는 희귀 mode 추정이 불안정할 수 있습니다.",
        "모델을 비교할 때 지지집합 estimator와 k를 같게 유지해야 합니다.",
      ],
      complements:
        "Generative Precision과 함께 읽고, 특징 공간 scatter에서 coverage와 unsupported spread를 구분합니다.",
      miniSim: {
        kind: "synth-feature-space",
        initialState: presetState("mode-collapse"),
        spotlightMetric: "generativeRecall",
      },
    },
  ],
  complementarity: {
    intro:
      "각 metric은 연결돼 있지만 같은 질문을 하지 않으므로, 어떤 통계와 지지집합을 택하느냐에 따라 앞서는 예측이 달라질 수 있습니다.",
    pairs: [
      { blindSpot: "1·2차 moment가 mode를 숨김", blindMetric: "FID", caughtBy: "Generative Recall" },
      { blindSpot: "유한 표본 estimator 동작", blindMetric: "FID", caughtBy: "KID" },
      { blindSpot: "coverage 없는 fidelity", blindMetric: "Generative Precision", caughtBy: "Generative Recall" },
      { blindSpot: "unsupported sample을 포함한 coverage", blindMetric: "Generative Recall", caughtBy: "Generative Precision" },
    ],
    benchmarks: [
      {
        name: "Synthesis 분포 보고",
        task: "실제·생성 의료영상 cohort 비교",
        combination: "FID + KID + Generative Precision + Generative Recall + 특징 공간 plot",
        perspective: "전역 moment 차이, kernel discrepancy, fidelity, coverage를 함께 검토합니다.",
      },
    ],
  },
};
