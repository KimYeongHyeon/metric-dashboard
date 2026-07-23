import { useLang } from "../../i18n/LanguageContext";

const svgStyle: React.CSSProperties = {
  width: "100%",
  maxWidth: 520,
  height: "auto",
  display: "block",
  fontFamily: "var(--font-ui)",
  fontSize: "var(--text-xs)",
};

function RankItem({
  rank,
  relevance,
  label,
}: {
  rank: number;
  relevance: number;
  label: string;
}) {
  return (
    <g transform={`translate(24 ${24 + (rank - 1) * 34})`}>
      <text x={0} y={19} fill="var(--c-text-dim)">{rank}</text>
      <rect x={22} y={0} width={300} height={26} rx={6} fill="var(--c-surface)" stroke="var(--c-border)" />
      <text x={34} y={18} fill="var(--c-text)">{label}</text>
      <text x={304} y={18} textAnchor="end" fill={relevance > 0 ? "var(--c-gt-text)" : "var(--c-warn-text)"}>
        rel {relevance}
      </text>
    </g>
  );
}

export function VlmRecallFigure() {
  const { lang } = useLang();
  const labels = lang === "ko"
    ? ["부분 관련 caption", "관련 없음", "정확한 caption", "관련 caption"]
    : ["partly relevant caption", "unrelated", "exact caption", "relevant caption"];
  return (
    <svg className="vlm-metric-figure" viewBox="0 0 520 178" role="img" aria-label={lang === "ko" ? "Recall@K가 top-K의 관련 항목 회수를 세는 도식" : "Recall@K counts relevant items retrieved within top K"} style={svgStyle}>
      {labels.map((label, index) => (
        <RankItem key={label} rank={index + 1} relevance={[1, 0, 3, 2][index] as number} label={label} />
      ))}
      <path d="M360 22 H388 V116 H360" fill="none" stroke="var(--c-pred-a)" strokeWidth={2} />
      <text x={402} y={67} fill="var(--c-pred-a-text)">K=3</text>
      <text x={360} y={150} fill="var(--c-text-dim)">
        {lang === "ko" ? "top 3에서 relevant 2/3 회수" : "2/3 relevant items retrieved in top 3"}
      </text>
    </svg>
  );
}

export function VlmMrrFigure() {
  const { lang } = useLang();
  const labels = lang === "ko" ? ["관련 없음", "관련 없음", "첫 relevant", "추가 relevant"] : ["unrelated", "unrelated", "first relevant", "another relevant"];
  return (
    <svg className="vlm-metric-figure" viewBox="0 0 520 178" role="img" aria-label={lang === "ko" ? "첫 relevant 항목의 역순위를 보여주는 MRR 도식" : "MRR uses the reciprocal rank of the first relevant item"} style={svgStyle}>
      {labels.map((label, index) => (
        <RankItem key={`${label}-${index}`} rank={index + 1} relevance={[0, 0, 2, 1][index] as number} label={label} />
      ))}
      <line x1={350} y1={95} x2={405} y2={95} stroke="var(--c-pred-a)" strokeWidth={2} />
      <text x={414} y={99} fill="var(--c-pred-a-text)">RR = 1/3</text>
    </svg>
  );
}

export function VlmMapFigure() {
  const { lang } = useLang();
  return (
    <svg className="vlm-metric-figure" viewBox="0 0 520 178" role="img" aria-label={lang === "ko" ? "relevant rank마다 precision을 평균하는 AP 도식" : "AP averages precision at each relevant rank"} style={svgStyle}>
      {[3, 0, 2, 0].map((relevance, index) => (
        <g key={index} transform={`translate(28 ${28 + index * 34})`}>
          <circle cx={12} cy={12} r={10} fill={relevance > 0 ? "var(--c-gt)" : "var(--c-surface-2)"} stroke="var(--c-border)" />
          <text x={38} y={17} fill="var(--c-text)">
            {lang === "ko" ? `${index + 1}위 · rel ${relevance}` : `rank ${index + 1} · rel ${relevance}`}
          </text>
          <text x={250} y={17} fill={relevance > 0 ? "var(--c-gt-text)" : "var(--c-text-dim)"}>
            {relevance > 0 ? `P@${index + 1} = ${index === 0 ? "1/1" : "2/3"}` : "—"}
          </text>
        </g>
      ))}
      <text x={500} y={82} textAnchor="end" fill="var(--c-pred-a-text)">AP = mean(P@relevant ranks)</text>
      <text x={500} y={112} textAnchor="end" fill="var(--c-text-dim)">
        {lang === "ko" ? "mAP = query별 AP 평균" : "mAP = mean AP across queries"}
      </text>
    </svg>
  );
}

export function VlmNdcgFigure() {
  const { lang } = useLang();
  const relevance = [1, 3, 2, 0];
  return (
    <svg className="vlm-metric-figure" viewBox="0 0 520 190" role="img" aria-label={lang === "ko" ? "graded relevance와 rank discount를 보여주는 nDCG 도식" : "nDCG combines graded relevance with rank discount"} style={svgStyle}>
      {relevance.map((grade, index) => {
        const height = grade * 32;
        return (
          <g key={index}>
            <rect x={42 + index * 92} y={150 - height} width={52} height={height} fill="var(--c-pred-a)" fillOpacity={0.2 + grade * 0.2} stroke="var(--c-pred-a)" />
            <text x={68 + index * 92} y={168} textAnchor="middle" fill="var(--c-text-dim)">rank {index + 1}</text>
            <text x={68 + index * 92} y={142 - height} textAnchor="middle" fill="var(--c-pred-a-text)">rel {grade}</text>
          </g>
        );
      })}
      <path d="M38 30 C130 40 220 74 386 128" fill="none" stroke="var(--c-warn)" strokeDasharray="5 4" />
      <text x={394} y={126} fill="var(--c-warn-text)">
        {lang === "ko" ? "rank discount" : "rank discount"}
      </text>
    </svg>
  );
}

export function VlmClipScoreFigure() {
  const { lang } = useLang();
  return (
    <svg className="vlm-metric-figure" viewBox="0 0 520 190" role="img" aria-label={lang === "ko" ? "image와 caption embedding의 cosine similarity를 보여주는 CLIPScore 도식" : "CLIPScore uses cosine similarity between image and caption embeddings"} style={svgStyle}>
      <defs>
        <marker id="vlm-vector-a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="var(--c-pred-a)" />
        </marker>
        <marker id="vlm-vector-b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="var(--c-pred-b)" />
        </marker>
      </defs>
      <line x1={110} y1={142} x2={286} y2={142} stroke="var(--c-pred-a)" strokeWidth={4} markerEnd="url(#vlm-vector-a)" />
      <line x1={110} y1={142} x2={258} y2={62} stroke="var(--c-pred-b)" strokeWidth={4} markerEnd="url(#vlm-vector-b)" />
      <path d="M180 142 A70 70 0 0 0 170 110" fill="none" stroke="var(--c-warn)" />
      <text x={196} y={118} fill="var(--c-warn-text)">cos θ</text>
      <text x={294} y={146} fill="var(--c-pred-a-text)">{lang === "ko" ? "image embedding" : "image embedding"}</text>
      <text x={266} y={58} fill="var(--c-pred-b-text)">{lang === "ko" ? "caption embedding" : "caption embedding"}</text>
      <text x={110} y={176} fill="var(--c-text-dim)">CLIPScore = 2.5 · max(cos θ, 0)</text>
    </svg>
  );
}
