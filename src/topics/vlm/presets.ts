import type { BilingualText, VlmRetrievalItem, VlmRetrievalState } from "../../types/engine";

export interface VlmPreset {
  readonly id: string;
  readonly label: string;
  readonly labelKo: string;
  readonly description: string;
  readonly descriptionKo: string;
  readonly state: VlmRetrievalState;
}

const text = (ko: string, en: string): BilingualText => ({ ko, en });

function item(
  id: string,
  ko: string,
  en: string,
  relevance: number,
  embedding: readonly number[],
): VlmRetrievalItem {
  return { id, label: text(ko, en), relevance, embedding };
}

const FIRST_HIT_ITEMS = [
  item("exact", "우측 하엽에 국소 음영이 있고 흉수는 없다.", "Focal right lower-lobe opacity; no pleural effusion.", 3, [1, 0]),
  item("acceptable", "우측 폐기저부에 공기공간 음영이 보인다.", "Airspace opacity is present at the right lung base.", 2, [0.92, 0.15]),
  item("partial", "폐기저부에 음영이 있다.", "There is a basilar opacity.", 1, [0.8, 0.3]),
  item("negation", "우측 하엽 음영은 보이지 않는다.", "No right lower-lobe opacity is seen.", 0, [0.97, 0.08]),
  item("unrelated", "좌측 기흉이 있다.", "A left pneumothorax is present.", 0, [0.1, 0.95]),
  item("generic", "흉부 영상이다.", "This is a chest image.", 0, [0.6, 0.6]),
] as const;

const SIMILARITY_ITEMS = [
  item("exact", "기흉은 없다.", "No pneumothorax is present.", 3, [0.96, 0.1]),
  item("acceptable", "흉막강 내 공기는 보이지 않는다.", "No pleural air is identified.", 2, [0.82, 0.2]),
  item("partial", "급성 흉막 이상은 없다.", "No acute pleural abnormality.", 1, [0.7, 0.3]),
  item("negation", "기흉이 있다.", "Pneumothorax is present.", 0, [0.99, 0.04]),
  item("unrelated", "심장이 커져 있다.", "The heart is enlarged.", 0, [0.2, 0.9]),
  item("generic", "흉부 X선이다.", "This is a chest radiograph.", 0, [0.58, 0.6]),
] as const;

const COVERAGE_ITEMS = [
  item("exact", "양측 흉수가 감소했다.", "Bilateral pleural effusions have decreased.", 3, [1, 0]),
  item("acceptable", "양측 흉막액이 이전보다 줄었다.", "Pleural fluid on both sides is reduced from prior.", 2, [0.9, 0.15]),
  item("partial", "흉수가 감소했다.", "Pleural effusion has decreased.", 1, [0.78, 0.28]),
  item("stable", "양측 흉수는 안정적이다.", "Bilateral pleural effusions are stable.", 0, [0.91, 0.12]),
  item("worse", "양측 흉수가 증가했다.", "Bilateral pleural effusions have increased.", 0, [0.88, 0.18]),
  item("unrelated", "폐부종은 없다.", "No pulmonary edema.", 0, [0.15, 0.92]),
] as const;

export const VLM_PRESETS: readonly VlmPreset[] = [
  {
    id: "first-hit-vs-coverage",
    label: "First hit vs coverage",
    labelKo: "첫 적중 대 coverage",
    description:
      "A puts a partly relevant caption first; B delays its first hit but retrieves more relevant captions near the top.",
    descriptionKo:
      "A는 부분 관련 caption을 첫 번째에 두고, B는 첫 적중이 늦지만 상위권에서 더 많은 관련 caption을 회수합니다.",
    state: {
      queryLabel: text("우측 하엽 음영", "Right lower-lobe opacity"),
      queryCues: [
        text("우측", "right"),
        text("하엽 음영", "lower-lobe opacity"),
        text("흉수 없음", "no effusion"),
      ],
      queryVisual: "opacity",
      queryEmbedding: [1, 0],
      items: FIRST_HIT_ITEMS,
      rankingA: ["partial", "generic", "unrelated", "negation", "exact", "acceptable"],
      rankingB: ["unrelated", "exact", "acceptable", "partial", "negation", "generic"],
    },
  },
  {
    id: "similarity-vs-assertion",
    label: "Similarity vs assertion",
    labelKo: "유사도 대 assertion",
    description:
      "A ranks a negation flip first because its embedding is close; B ranks clinically aligned captions first.",
    descriptionKo:
      "A는 embedding이 가까운 negation flip을 첫 번째에 두고, B는 임상 의미가 정렬된 caption을 앞에 둡니다.",
    state: {
      queryLabel: text("기흉 없음", "No pneumothorax"),
      queryCues: [
        text("기흉", "pneumothorax"),
        text("부정", "negated"),
        text("흉막", "pleural"),
      ],
      queryVisual: "no-pneumothorax",
      queryEmbedding: [1, 0],
      items: SIMILARITY_ITEMS,
      rankingA: ["negation", "generic", "exact", "acceptable", "partial", "unrelated"],
      rankingB: ["exact", "acceptable", "partial", "generic", "unrelated", "negation"],
    },
  },
  {
    id: "exact-vs-many-relevant",
    label: "Exact top-1 vs many relevant",
    labelKo: "정확한 top-1 대 다수 관련 항목",
    description:
      "A puts the exact caption first; B groups several acceptable captions near the top before the exact wording.",
    descriptionKo:
      "A는 exact caption을 첫 번째에 두고, B는 exact wording보다 여러 acceptable caption을 상위권에 모읍니다.",
    state: {
      queryLabel: text("양측 흉수 감소", "Bilateral effusions decreased"),
      queryCues: [
        text("양측", "bilateral"),
        text("흉수", "effusion"),
        text("감소", "decreased"),
      ],
      queryVisual: "bilateral-effusion",
      queryEmbedding: [1, 0],
      items: COVERAGE_ITEMS,
      rankingA: ["exact", "stable", "worse", "unrelated", "partial", "acceptable"],
      rankingB: ["partial", "acceptable", "stable", "exact", "worse", "unrelated"],
    },
  },
] as const;

export const VLM_QUERY_SCENES = VLM_PRESETS.map((preset) => ({
  id: preset.id,
  label: preset.state.queryLabel,
  cues: preset.state.queryCues,
  state: { ...preset.state, rankingA: [], rankingB: [] },
}));
