import type { Scenario } from "../../types/topic";
import { riskPredictionScenarios } from "./scenarios";

export const riskPredictionScenariosKo: Scenario[] =
  riskPredictionScenarios.map((scenario) => {
    switch (scenario.id) {
      case "recurrence-ranking-calibration":
        return {
          ...scenario,
          title: "재발 risk: 순위 분리와 probability alignment",
          clinical: {
            situation: "두 모델이 근치 치료 뒤 5년 재발 risk를 예측합니다.",
            modality: "영상 + 임상 변수",
            atStake: "모델 A는 이른 event 순서를 더 분리하고, 모델 B는 확률을 관측 event rate에 더 가깝게 둡니다.",
            consequence: "환자 순위와 그 순위에 붙은 probability가 서로 다른 방향으로 비교를 이끌 수 있습니다.",
          },
          teachingPoint: "C-index와 horizon-specific AUC는 ordering을, Calibration gap과 Brier score는 probability scale을 강조합니다.",
        };
      case "horizon-censoring":
        return {
          ...scenario,
          title: "진행 risk: horizon이 비교 집합을 바꿈",
          clinical: {
            situation: "이른 event·늦은 event·불완전 follow-up이 섞인 cohort를 4년 진행 risk로 평가합니다.",
            modality: "종양 longitudinal imaging",
            atStake: "horizon 전에 censor된 환자는 censoring estimator 없이 known event-by-horizon label을 가질 수 없습니다.",
            consequence: "horizon을 바꾸면 C-index pair와 time-dependent AUC·Brier score에 들어가는 환자가 달라집니다.",
          },
          teachingPoint: "time-aware metric은 comparable case를 정의한 horizon·censoring rule과 분리해 해석할 수 없습니다.",
        };
      case "intervention-threshold":
        return {
          ...scenario,
          title: "추적 intervention: ranking과 net benefit",
          clinical: {
            situation: "한 진료팀이 5년 예측 risk로 강화 영상 추적 대상자를 정합니다.",
            modality: "risk-guided surveillance",
            atStake: "action threshold는 missed event와 불필요한 follow-up의 상대적 결과를 반영합니다.",
            consequence: "ranking에서 앞선 모델과 선택 threshold의 net benefit에서 앞선 전략이 다를 수 있습니다.",
          },
          teachingPoint: "DCA는 명시한 threshold의 decision rule을 평가하며 AUROC나 C-index의 ordering을 그대로 이어받지 않습니다.",
        };
      default:
        return {
          ...scenario,
          title: "외부 site: pooled metric이 subgroup shift를 가림",
          clinical: {
            situation: "event rate와 acquisition pathway가 다른 두 병원에서 risk model을 평가합니다.",
            modality: "다기관 임상 배치",
            atStake: "pooled ranking과 error는 site-specific probability alignment를 숨길 수 있습니다.",
            consequence: "배치 보고에는 pooled metric set 옆에 site·clinical subgroup breakdown이 필요합니다.",
          },
          teachingPoint: "risk stratification과 subgroup analysis는 transportability 검토를 돕고, TRIPOD+AI·PROBAST+AI는 reporting·bias assessment를 performance metric과 분리합니다.",
        };
    }
  });
