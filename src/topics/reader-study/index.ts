import type { Topic } from "../../types/topic";
import ReaderStudyPlayground from "./Playground";
import { readerStudyLearn } from "./content";
import { readerStudyLearnKo } from "./contentKo";
import { readerStudyScenarios } from "./scenarios";
import { readerStudyScenariosKo } from "./scenariosKo";

const readerStudyTopic: Topic = {
  id: "reader-study",
  group: "clinical",
  title: "Reader Study",
  status: "available",
  learn: readerStudyLearn,
  learnKo: readerStudyLearnKo,
  Playground: ReaderStudyPlayground,
  scenarios: readerStudyScenarios,
  scenariosKo: readerStudyScenariosKo,
};

export default readerStudyTopic;
