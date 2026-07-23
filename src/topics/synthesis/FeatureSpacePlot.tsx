import { useId, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { distributionStats, supportRadii } from "../../engine/metrics/synthesis";
import { useLang } from "../../i18n/LanguageContext";
import type { SynthesisComparisonState, Vec2 } from "../../types/engine";

export type SynthesisLayer = "reference" | "A" | "B";

interface FeatureSpacePlotProps {
  state: SynthesisComparisonState;
  activeLayer?: SynthesisLayer;
  onAddPoint?: (layer: SynthesisLayer, point: Vec2) => void;
  compact?: boolean;
  showSupport?: boolean;
  ariaLabel?: string;
}

const L = {
  ko: {
    label: "reference와 예측 A, B의 2차원 특징 공간",
    reference: "Reference",
    a: "예측 A",
    b: "예측 B",
    keyboard:
      "화살표 키로 커서를 움직이고 Enter 또는 Space로 점을 추가합니다.",
    moment: "평균·공분산 타원",
    support: "k-NN 지지 반경",
  },
  en: {
    label: "Two-dimensional feature space for reference and predictions A and B",
    reference: "Reference",
    a: "Prediction A",
    b: "Prediction B",
    keyboard:
      "Move the cursor with arrow keys, then press Enter or Space to add a point.",
    moment: "mean/covariance ellipse",
    support: "k-NN support radius",
  },
} as const;

const WIDTH = 320;
const HEIGHT = 260;
const PAD_X = 28;
const PAD_Y = 24;
const PLOT_W = WIDTH - PAD_X * 2;
const PLOT_H = HEIGHT - PAD_Y * 2;

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function sx(x: number): number {
  return PAD_X + clamp01(x) * PLOT_W;
}

function sy(y: number): number {
  return HEIGHT - PAD_Y - clamp01(y) * PLOT_H;
}

function ellipseFor(points: readonly Vec2[]) {
  const stats = distributionStats(points);
  if (!stats) return null;
  const [[a, b], [, d]] = stats.covariance;
  const screenA = a * PLOT_W ** 2;
  const screenB = -b * PLOT_W * PLOT_H;
  const screenD = d * PLOT_H ** 2;
  const angle = 0.5 * Math.atan2(2 * screenB, screenA - screenD);
  const delta = Math.sqrt(
    Math.max(0, (screenA - screenD) ** 2 + 4 * screenB ** 2),
  );
  const lambda1 = Math.max(0, (screenA + screenD + delta) / 2);
  const lambda2 = Math.max(0, (screenA + screenD - delta) / 2);
  return {
    cx: sx(stats.mean[0]),
    cy: sy(stats.mean[1]),
    rx: Math.max(5, Math.sqrt(lambda1)),
    ry: Math.max(4, Math.sqrt(lambda2)),
    angle: (angle * 180) / Math.PI,
  };
}

function DistributionEllipse({
  points,
  color,
}: {
  points: readonly Vec2[];
  color: string;
}) {
  const ellipse = ellipseFor(points);
  if (!ellipse) return null;
  return (
    <ellipse
      cx={ellipse.cx}
      cy={ellipse.cy}
      rx={ellipse.rx}
      ry={ellipse.ry}
      transform={`rotate(${ellipse.angle} ${ellipse.cx} ${ellipse.cy})`}
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      strokeDasharray="5 4"
      opacity="0.65"
    />
  );
}

function PointMarks({
  points,
  layer,
}: {
  points: readonly Vec2[];
  layer: SynthesisLayer;
}) {
  const color =
    layer === "reference"
      ? "var(--c-gt)"
      : layer === "A"
        ? "var(--c-pred-a)"
        : "var(--c-pred-b)";
  return points.map(([x, y], index) => {
    const px = sx(x);
    const py = sy(y);
    if (layer === "reference") {
      return (
        <circle
          key={`${layer}-${index}`}
          cx={px}
          cy={py}
          r="4.5"
          fill={color}
          stroke="var(--c-surface)"
          strokeWidth="1"
        />
      );
    }
    if (layer === "A") {
      return (
        <rect
          key={`${layer}-${index}`}
          x={px - 4}
          y={py - 4}
          width="8"
          height="8"
          rx="1"
          fill={color}
          stroke="var(--c-surface)"
          strokeWidth="1"
        />
      );
    }
    return (
      <path
        key={`${layer}-${index}`}
        d={`M ${px} ${py - 5} L ${px + 5} ${py} L ${px} ${py + 5} L ${px - 5} ${py} Z`}
        fill={color}
        stroke="var(--c-surface)"
        strokeWidth="1"
      />
    );
  });
}

function SupportEllipses({
  points,
  k,
  color,
}: {
  points: readonly Vec2[];
  k: number;
  color: string;
}) {
  const radii = supportRadii(points, k);
  if (radii.length !== points.length) return null;
  return points.map(([x, y], index) => (
    <ellipse
      key={`support-${index}`}
      data-role="support-region"
      cx={sx(x)}
      cy={sy(y)}
      rx={Math.max(2, (radii[index] ?? 0) * PLOT_W)}
      ry={Math.max(2, (radii[index] ?? 0) * PLOT_H)}
      fill="none"
      stroke={color}
      strokeWidth="1"
      opacity="0.36"
    />
  ));
}

function pointerToFeaturePoint(
  clientX: number,
  clientY: number,
  rect: Pick<DOMRect, "left" | "top" | "width" | "height">,
): Vec2 | undefined {
  if (rect.width <= 0 || rect.height <= 0) return undefined;
  const scale = Math.min(rect.width / WIDTH, rect.height / HEIGHT);
  const offsetX = rect.left + (rect.width - WIDTH * scale) / 2;
  const offsetY = rect.top + (rect.height - HEIGHT * scale) / 2;
  const svgX = (clientX - offsetX) / scale;
  const svgY = (clientY - offsetY) / scale;
  if (
    svgX < PAD_X ||
    svgX > WIDTH - PAD_X ||
    svgY < PAD_Y ||
    svgY > HEIGHT - PAD_Y
  ) {
    return undefined;
  }
  return [(svgX - PAD_X) / PLOT_W, 1 - (svgY - PAD_Y) / PLOT_H];
}

export function FeatureSpaceLegend() {
  const { lang } = useLang();
  const t = L[lang];
  return (
    <div className="synth-legend" aria-label={`${t.reference}, ${t.a}, ${t.b}`}>
      <span><i className="synth-dot synth-dot-ref" aria-hidden="true" />{t.reference}</span>
      <span><i className="synth-dot synth-dot-a" aria-hidden="true" />{t.a}</span>
      <span><i className="synth-dot synth-dot-b" aria-hidden="true" />{t.b}</span>
      <span><i className="synth-line" aria-hidden="true" />{t.moment}</span>
      <span><i className="synth-ring" aria-hidden="true" />{t.support}</span>
      <style>{`
        .synth-legend { display:flex; flex-wrap:wrap; gap:var(--space-3); color:var(--c-text-dim); font:var(--text-xs) var(--font-ui); }
        .synth-legend span { display:inline-flex; align-items:center; gap:var(--space-1); }
        .synth-dot { display:inline-block; width:10px; height:10px; background:var(--c-gt); border-radius:var(--radius-full); }
        .synth-dot-a { background:var(--c-pred-a); border-radius:var(--radius-sm); }
        .synth-dot-b { background:var(--c-pred-b); border-radius:0; transform:rotate(45deg) scale(.78); }
        .synth-line { display:inline-block; width:18px; border-top:2px dashed var(--c-text-dim); }
        .synth-ring { display:inline-block; width:12px; height:12px; border:1.5px solid var(--c-text-dim); border-radius:var(--radius-full); }
      `}</style>
    </div>
  );
}

export function FeatureSpacePlot({
  state,
  activeLayer,
  onAddPoint,
  compact = false,
  showSupport = true,
  ariaLabel,
}: FeatureSpacePlotProps) {
  const { lang } = useLang();
  const t = L[lang];
  const [cursor, setCursor] = useState<Vec2>([0.5, 0.5]);
  const clipId = `synth-plot-${useId().replaceAll(":", "")}`;
  const interactive = Boolean(activeLayer && onAddPoint);

  const add = (point: Vec2) => {
    if (activeLayer && onAddPoint) onAddPoint(activeLayer, point);
  };

  const handlePointer = (event: PointerEvent<SVGSVGElement>) => {
    if (!interactive) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const point = pointerToFeaturePoint(event.clientX, event.clientY, rect);
    if (!point) return;
    setCursor(point);
    add(point);
  };

  const handleKey = (event: KeyboardEvent<SVGSVGElement>) => {
    if (!interactive) return;
    const step = event.shiftKey ? 0.1 : 0.04;
    let next = cursor;
    if (event.key === "ArrowLeft") next = [clamp01(cursor[0] - step), cursor[1]];
    if (event.key === "ArrowRight") next = [clamp01(cursor[0] + step), cursor[1]];
    if (event.key === "ArrowUp") next = [cursor[0], clamp01(cursor[1] + step)];
    if (event.key === "ArrowDown") next = [cursor[0], clamp01(cursor[1] - step)];
    if (next !== cursor) {
      event.preventDefault();
      setCursor(next);
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      add(cursor);
    }
  };

  return (
    <div className={compact ? "synth-plot synth-plot-compact" : "synth-plot"}>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={ariaLabel ?? t.label}
        aria-describedby={interactive ? "synth-keyboard-help" : undefined}
        tabIndex={interactive ? 0 : undefined}
        onPointerDown={handlePointer}
        onKeyDown={handleKey}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x={PAD_X} y={PAD_Y} width={PLOT_W} height={PLOT_H} rx="8" />
          </clipPath>
        </defs>
        <rect
          x={PAD_X}
          y={PAD_Y}
          width={PLOT_W}
          height={PLOT_H}
          rx="8"
          fill="var(--c-surface-2)"
          stroke="var(--c-border)"
        />
        {[0.25, 0.5, 0.75].map((value) => (
          <g key={value}>
            <line x1={sx(value)} y1={PAD_Y} x2={sx(value)} y2={HEIGHT - PAD_Y} stroke="var(--c-border)" opacity=".45" />
            <line x1={PAD_X} y1={sy(value)} x2={WIDTH - PAD_X} y2={sy(value)} stroke="var(--c-border)" opacity=".45" />
          </g>
        ))}
        <g clipPath={`url(#${clipId})`}>
          {showSupport && state.reference.length > 1 ? (
            <>
              <SupportEllipses points={state.reference} k={state.k} color="var(--c-gt)" />
              <SupportEllipses points={state.samplesA} k={state.k} color="var(--c-pred-a)" />
              <SupportEllipses points={state.samplesB} k={state.k} color="var(--c-pred-b)" />
            </>
          ) : null}
          <DistributionEllipse points={state.reference} color="var(--c-gt)" />
          <DistributionEllipse points={state.samplesA} color="var(--c-pred-a)" />
          <DistributionEllipse points={state.samplesB} color="var(--c-pred-b)" />
          <PointMarks points={state.reference} layer="reference" />
          <PointMarks points={state.samplesA} layer="A" />
          <PointMarks points={state.samplesB} layer="B" />
          {interactive ? (
            <g aria-hidden="true">
              <line x1={sx(cursor[0]) - 7} y1={sy(cursor[1])} x2={sx(cursor[0]) + 7} y2={sy(cursor[1])} stroke="var(--c-pred-a)" />
              <line x1={sx(cursor[0])} y1={sy(cursor[1]) - 7} x2={sx(cursor[0])} y2={sy(cursor[1]) + 7} stroke="var(--c-pred-a)" />
            </g>
          ) : null}
        </g>
      </svg>
      {interactive ? <p id="synth-keyboard-help" className="synth-keyboard-help">{t.keyboard}</p> : null}
      <style>{`
        .synth-plot { width:100%; }
        .synth-plot svg { display:block; width:100%; min-height:260px; border-radius:var(--radius-md); touch-action:none; }
        .synth-plot svg:focus-visible { outline:3px solid var(--c-pred-a); outline-offset:2px; }
        .synth-plot-compact { max-width:560px; margin-inline:auto; }
        .synth-plot-compact svg { min-height:190px; }
        .synth-keyboard-help { margin:var(--space-2) 0 0; color:var(--c-text-dim); font:var(--text-xs) var(--font-ui); }
        @media (max-width:520px) { .synth-plot svg { min-height:220px; } }
      `}</style>
    </div>
  );
}

export default FeatureSpacePlot;
