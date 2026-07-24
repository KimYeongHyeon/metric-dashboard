import type { Topic } from "../../types/topic";
import { riskPredictionLearn } from "./content";
import { riskPredictionLearnKo } from "./contentKo";
import RiskPredictionPlayground from "./Playground";
import { riskPredictionScenarios } from "./scenarios";
import { riskPredictionScenariosKo } from "./scenariosKo";

const riskPredictionTopic: Topic = {
  id: "risk-prediction",
  group: "clinical",
  title: "Risk Prediction",
  status: "available",
  learn: riskPredictionLearn,
  learnKo: riskPredictionLearnKo,
  Playground: RiskPredictionPlayground,
  scenarios: riskPredictionScenarios,
  scenariosKo: riskPredictionScenariosKo,
};

export default riskPredictionTopic;
