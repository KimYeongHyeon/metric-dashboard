import type { LearnContent } from "../../types/topic";
import { riskPredictionLearn } from "./content";

const sections: LearnContent["sections"] = [
  {
    ...riskPredictionLearn.sections[0]!,
    title: "AUROC — 고정 horizon의 discrimination",
    meaning:
      "AUROC는 고정 horizon 안에 event가 발생한 환자가 그 시점까지 event가 없는 환자보다 높은 score를 받는지 묻습니다.",
    features: [
      "모든 score threshold에 걸친 순위 분리를 요약합니다.",
      "하나의 고정 horizon에서는 event-by-time 이진 비교로 읽을 수 있습니다.",
    ],
    caveats: [
      "horizon 전에 censor된 환자는 label을 알 수 없으므로 censoring 처리법을 명시해야 합니다.",
      "AUROC는 30% 같은 예측 확률이 실제 관측 빈도와 맞는지 알려주지 않습니다.",
      "순위 통계만으로 action threshold나 임상 net benefit을 정할 수 없습니다.",
    ],
    complements:
      "같은 horizon의 Calibration·Brier score와 함께 보고, 실제 action threshold에서 DCA를 확인합니다.",
  },
  {
    ...riskPredictionLearn.sections[1]!,
    title: "C-index — event time의 순서 평가",
    meaning:
      "C-index는 비교 가능한 환자 pair에서 event가 더 일찍 관측된 환자에게 더 높은 risk score가 배정됐는지 확인합니다.",
    features: [
      "순위 비교를 time-to-event 데이터로 확장합니다.",
      "event 순서를 사용하고 censoring 아래에서 순서를 판단할 수 있는 pair만 계산합니다.",
    ],
    caveats: [
      "follow-up 전체를 하나의 숫자로 평균하므로 horizon별 변화가 가려질 수 있습니다.",
      "연구 간 비교에서는 comparable pair 정의와 censoring 가정이 같아야 합니다.",
      "C-index는 순서를 평가하며 probability alignment나 임상 결과는 직접 평가하지 않습니다.",
    ],
    complements:
      "명시한 horizon에는 time-dependent AUC를, 확률 정확도에는 Calibration 또는 Integrated Brier score를 함께 봅니다.",
  },
  {
    ...riskPredictionLearn.sections[2]!,
    title: "time-dependent AUC — 시점 t의 discrimination",
    meaning:
      "time-dependent AUC는 특정 시점 t에서 discrimination 질문을 반복하므로 horizon에 따라 case와 control 구성이 달라집니다.",
    features: [
      "짧은 follow-up과 긴 follow-up에서 순위 분리가 달라지는지 보여줍니다.",
      "1년·3년·5년처럼 임상적으로 해석 가능한 horizon에 값을 연결합니다.",
    ],
    caveats: [
      "estimator마다 case/control 정의와 censoring weight가 다를 수 있습니다.",
      "horizon 하나만 고르면 다른 follow-up 구간의 양상을 놓칠 수 있습니다.",
      "여전히 calibration이나 decision utility를 평가하지 않습니다.",
    ],
    complements:
      "여러 horizon을 plot하고 Integrated Brier score와 horizon별 Calibration을 함께 봅니다.",
  },
  {
    ...riskPredictionLearn.sections[3]!,
    title: "Calibration — 예측 확률과 관측 빈도의 정렬",
    meaning:
      "Calibration은 predicted risk와 실제 event 빈도를 비교합니다. reliability curve는 구간별 어긋남을, slope/intercept와 expected-to-observed ratio는 서로 다른 mismatch를 요약합니다.",
    features: [
      "30% risk라는 말이 비교 가능한 환자 100명 중 약 30건의 event와 대응하는지 직접 확인합니다.",
      "curve를 통해 risk range별 probability alignment 변화를 볼 수 있습니다.",
      "slope·intercept·E/O ratio·calibration gap은 서로 다른 이탈을 설명하므로 정의를 유지해야 합니다.",
    ],
    caveats: [
      "binning·smoothing·표본 수·horizon·censoring correction에 따라 추정치가 달라집니다.",
      "pooled calibration은 site·scanner·인구학·임상 subgroup shift를 숨길 수 있습니다.",
      "순위를 보존하면서 확률 전체가 한 방향으로 이동할 수 있습니다.",
    ],
    complements:
      "순위에는 AUROC 또는 C-index를, 결합된 probability error에는 Brier score를 함께 봅니다.",
  },
  {
    ...riskPredictionLearn.sections[4]!,
    title: "Brier score — 한 horizon의 probability error",
    meaning:
      "Brier score는 한 horizon에서 예측 event probability와 관측 event indicator 사이의 제곱 차이를 평균합니다.",
    features: [
      "순위 오류와 probability misalignment 모두에 반응합니다.",
      "각 환자의 probability error를 공통된 squared-error scale로 모읍니다.",
    ],
    caveats: [
      "기준 scale은 event prevalence와 평가 horizon에 의존합니다.",
      "horizon 전에 censor된 환자는 weighting 또는 다른 명시적 처리 규칙이 필요합니다.",
      "scalar만으로는 error가 ranking·calibration·특정 subgroup 중 어디서 생겼는지 알 수 없습니다.",
    ],
    complements:
      "AUROC와 Calibration을 함께 봐서 probability error의 원인을 분리합니다.",
  },
  {
    ...riskPredictionLearn.sections[5]!,
    title: "Integrated Brier score — follow-up 전반의 error",
    meaning:
      "Integrated Brier score는 한 horizon만 보지 않고 follow-up 구간의 time-specific Brier score를 통합합니다.",
    features: [
      "여러 시점의 probability error를 요약합니다.",
      "integration interval 자체가 metric 정의에 포함됩니다.",
    ],
    caveats: [
      "실제 분석은 보통 time-specific survival prediction과 inverse-probability-of-censoring weight를 사용합니다.",
      "인터랙티브 demo는 constant-hazard 교육용 curve를 쓰고 각 시점 전에 censor돼 label을 모르는 환자는 제외합니다.",
      "integration window나 censoring estimator가 다르면 값을 직접 바꿔 읽을 수 없습니다.",
    ],
    complements:
      "임상적으로 중요한 horizon의 time-dependent AUC와 Calibration을 integrated summary 옆에 보고합니다.",
  },
  {
    ...riskPredictionLearn.sections[6]!,
    title: "DCA와 Net Benefit — action threshold의 utility",
    meaning:
      "Decision curve analysis는 false positive를 threshold odds로 가중해 model-guided action과 treat-all·treat-none 전략의 net benefit을 threshold 전반에서 비교합니다.",
    features: [
      "predicted risk를 구체적인 action rule과 연결합니다.",
      "어떤 threshold 구간에서 어느 전략이 앞서는지 보여줍니다.",
      "선택한 threshold를 통해 FP와 FN의 상대적 결과를 명시합니다.",
    ],
    caveats: [
      "Net benefit은 임상 action·대상 집단·horizon·threshold range에 의존합니다.",
      "discrimination에서 앞선 모델이 운영 threshold의 net benefit에서도 앞선다고 단정할 수 없습니다.",
      "현실적이지 않은 threshold는 수학적으로 계산 가능해도 임상 질문과 연결되지 않습니다.",
    ],
    complements:
      "Calibration으로 probability scale을 확인하고 실제 threshold policy를 DCA와 함께 보고합니다.",
  },
  {
    ...riskPredictionLearn.sections[7]!,
    title: "Risk stratification · subgroup · TRIPOD+AI · PROBAST+AI",
    meaning:
      "risk group, Kaplan–Meier 또는 cumulative-incidence curve, subgroup breakdown, transparent reporting, risk-of-bias 평가는 patient-level metric을 대신하는 값이 아니라 보조 검증입니다.",
    features: [
      "risk-group curve는 group 단위 outcome이 시간 축에서 분리되는지 보여줍니다.",
      "인구학·임상 subgroup 분석은 pooled performance가 배치 환경에서도 유지되는지 확인합니다.",
      "TRIPOD+AI는 transparent reporting을, PROBAST+AI는 risk of bias와 applicability를 구조화합니다.",
    ],
    caveats: [
      "risk-group separation만으로 개별 예측 확률의 calibration을 입증할 수 없습니다.",
      "subgroup 표본 수와 다중 비교 때문에 차이가 불안정할 수 있습니다.",
      "reporting·bias tool은 performance metric이 아니며 metric table의 한 값으로 합치면 안 됩니다.",
    ],
    complements:
      "primary metric set·subgroup breakdown·reporting checklist·bias/applicability assessment를 서로 다른 evidence layer로 유지합니다.",
  },
];

export const riskPredictionLearnKo: LearnContent = {
  intro:
    "Risk prediction은 현재 label의 yes/no만이 아니라 미래 event probability 또는 time-to-event risk를 예측합니다. 따라서 discrimination·calibration·prediction error·clinical utility를 분리하고 time horizon과 censoring 규칙을 명시해야 합니다. risk stratification·subgroup analysis·TRIPOD+AI·PROBAST+AI는 pooled scalar가 제공하지 못하는 검증을 더합니다.",
  sections,
  complementarity: {
    intro:
      "Risk-prediction metric은 서로 다른 질문에 답하므로 예측 A가 ordering에서 앞서도 예측 B가 probability error나 threshold-specific utility에서 앞설 수 있습니다.",
    pairs: [
      { blindSpot: "probability alignment 없는 ranking", blindMetric: "AUROC / C-index", caughtBy: "Calibration" },
      { blindSpot: "한 horizon이 time variation을 숨김", blindMetric: "AUROC / Brier score", caughtBy: "time-dependent AUC / Integrated Brier score" },
      { blindSpot: "action consequence 없는 통계 성능", blindMetric: "C-index", caughtBy: "DCA / Net Benefit" },
      { blindSpot: "pooled 결과가 deployment shift를 숨김", blindMetric: "overall cohort metric", caughtBy: "subgroup analysis" },
    ],
    benchmarks: [
      {
        name: "Risk prediction 평가 보고",
        task: "censoring이 있는 임상 event prediction model 평가",
        combination:
          "C-index + time-dependent AUC + Calibration + Brier score / Integrated Brier score + DCA + subgroup analysis",
        perspective:
          "ordering·probability alignment·time-varying error·action utility·transportability를 분리해 검토합니다.",
      },
    ],
  },
};
