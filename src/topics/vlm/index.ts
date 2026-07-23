import type { Topic } from "../../types/topic";
import Playground from "./Playground";
import { vlmLearn } from "./content";
import { vlmLearnKo } from "./contentKo";
import { vlmScenarios } from "./scenarios";
import { vlmScenariosKo } from "./scenariosKo";

const vlmTopic: Topic = {
  id: "vlm",
  group: "language",
  title: "VLM — Image–Text Alignment",
  status: "available",
  learn: vlmLearn,
  learnKo: vlmLearnKo,
  Playground,
  scenarios: vlmScenarios,
  scenariosKo: vlmScenariosKo,
};

export default vlmTopic;
