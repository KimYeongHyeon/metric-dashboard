import type { Topic } from "../../types/topic";
import { synthesisLearn } from "./content";
import { synthesisLearnKo } from "./contentKo";
import SynthesisPlayground from "./Playground";
import { synthesisScenarios } from "./scenarios";
import { synthesisScenariosKo } from "./scenariosKo";

const synthesisTopic: Topic = {
  id: "synthesis",
  group: "generative",
  title: "Image Synthesis",
  status: "available",
  learn: synthesisLearn,
  learnKo: synthesisLearnKo,
  Playground: SynthesisPlayground,
  scenarios: synthesisScenarios,
  scenariosKo: synthesisScenariosKo,
};

export default synthesisTopic;
