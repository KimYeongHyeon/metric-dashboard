import { useLang } from "../../i18n/LanguageContext";
import { FeatureSpaceLegend, FeatureSpacePlot } from "../../topics/synthesis/FeatureSpacePlot";
import { SYNTH_PRESETS } from "../../topics/synthesis/presets";

const noteStyle: React.CSSProperties = {
  margin: 0,
  color: "var(--c-text-dim)",
  fontFamily: "var(--font-ui)",
  fontSize: "var(--text-xs)",
  lineHeight: 1.5,
};

function Figure({
  presetIndex,
  noteKo,
  noteEn,
  showSupport = false,
}: {
  presetIndex: number;
  noteKo: string;
  noteEn: string;
  showSupport?: boolean;
}) {
  const { lang } = useLang();
  return (
    <div style={{ display: "grid", gap: "var(--space-2)" }}>
      <FeatureSpacePlot
        state={SYNTH_PRESETS[presetIndex].state}
        compact
        showSupport={showSupport}
      />
      <FeatureSpaceLegend />
      <p style={noteStyle}>{lang === "ko" ? noteKo : noteEn}</p>
    </div>
  );
}

export function SynthesisFidFigure() {
  return (
    <Figure
      presetIndex={2}
      noteKo="점선 타원은 특징의 평균과 공분산을 요약합니다. 서로 다른 점 구성이 비슷한 moment를 만들 수 있습니다."
      noteEn="Dashed ellipses summarize feature means and covariances. Different point arrangements can produce similar moments."
    />
  );
}

export function SynthesisKidFigure() {
  return (
    <Figure
      presetIndex={3}
      noteKo="KID는 sample 간 polynomial-kernel 유사도를 이용한 unbiased MMD² 추정치입니다."
      noteEn="KID is an unbiased MMD² estimate built from polynomial-kernel similarities between samples."
    />
  );
}

export function SynthesisPrecisionFigure() {
  return (
    <Figure
      presetIndex={0}
      showSupport
      noteKo="옅은 원은 reference sample의 이웃 반경입니다. 생성 sample이 이 지지집합 안에 있는 비율을 봅니다."
      noteEn="Faint circles show reference-neighbor radii. Precision counts generated samples inside that support."
    />
  );
}

export function SynthesisRecallFigure() {
  return (
    <Figure
      presetIndex={0}
      showSupport
      noteKo="Recall은 reference sample 중 생성 분포의 이웃 지지집합이 덮는 비율을 봅니다."
      noteEn="Recall counts reference samples covered by the generated distribution's neighbor support."
    />
  );
}
