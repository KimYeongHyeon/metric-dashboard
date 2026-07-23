import { useMemo, useState } from "react";
import { clipScore, ndcgAtK, reciprocalRank } from "../../engine/metrics/vlmRetrieval";
import { useLang } from "../../i18n/LanguageContext";
import type { MiniSimConfig } from "../../types/topic";
import { AnimatedMetricBlock } from "./AnimatedMetricBlock";

const L = {
  ko: {
    firstRank: "첫 relevant rank",
    exactRank: "exact caption rank",
    angle: "embedding 각도",
    rrNote: "첫 relevant 항목만 앞으로 이동하면 RR이 변합니다.",
    ndcgNote: "graded relevance가 큰 항목을 앞에 둘수록 nDCG가 반응합니다.",
    clipNote: "여기서는 이미 계산된 embedding vector의 각도만 바꿉니다. CLIP model inference는 실행하지 않습니다.",
  },
  en: {
    firstRank: "First relevant rank",
    exactRank: "Exact-caption rank",
    angle: "Embedding angle",
    rrNote: "Only the first relevant item's position changes reciprocal rank.",
    ndcgNote: "nDCG reacts when higher graded relevance moves toward the front.",
    clipNote: "This changes only the angle of precomputed embedding vectors; it does not run CLIP inference.",
  },
} as const;

const rootStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-3)",
};

const labelStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-1)",
  color: "var(--c-text)",
  fontSize: "var(--text-xs)",
};

const noteStyle: React.CSSProperties = {
  margin: 0,
  color: "var(--c-text-dim)",
  fontSize: "var(--text-xs)",
  lineHeight: 1.5,
};

export default function VlmRankingSim({ config }: { config: MiniSimConfig }) {
  const { lang } = useLang();
  const t = L[lang];
  const [value, setValue] = useState(config.kind === "vlm-embedding-angle" ? 30 : 3);
  const result = useMemo(() => {
    if (config.kind === "vlm-first-hit") {
      return reciprocalRank([
        ...new Array(Math.max(0, value - 1)).fill(0),
        1,
        ...new Array(Math.max(0, 6 - value)).fill(0),
      ]);
    }
    if (config.kind === "vlm-graded-order") {
      const grades = [2, 1, 0, 0];
      grades.splice(Math.max(0, value - 1), 0, 3);
      return ndcgAtK(grades.slice(0, 4), 4);
    }
    const radians = (value * Math.PI) / 180;
    return clipScore([1, 0], [Math.cos(radians), Math.sin(radians)]);
  }, [config.kind, value]);

  const isAngle = config.kind === "vlm-embedding-angle";
  const isNdcg = config.kind === "vlm-graded-order";
  const label = isAngle ? t.angle : isNdcg ? t.exactRank : t.firstRank;
  const note = isAngle ? t.clipNote : isNdcg ? t.ndcgNote : t.rrNote;

  return (
    <div style={rootStyle}>
      <label style={labelStyle}>
        {label}: {value}{isAngle ? "°" : ""}
        <input
          type="range"
          min={1}
          max={isAngle ? 180 : isNdcg ? 4 : 6}
          step={1}
          value={value}
          aria-label={label}
          onChange={(event) => setValue(Number(event.currentTarget.value))}
        />
      </label>
      <AnimatedMetricBlock
        dataMetric={isAngle ? "clipscore" : isNdcg ? "ndcg" : "rr"}
        label={isAngle ? "CLIPScore" : isNdcg ? "nDCG" : "RR"}
        value={result}
      />
      <p style={noteStyle}>{note}</p>
    </div>
  );
}
