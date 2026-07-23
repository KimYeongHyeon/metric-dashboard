import { useState } from "react";
import type { CSSProperties } from "react";
import { DisagreementInsight } from "../../components/DisagreementInsight";
import { MetricTable } from "../../components/MetricTable";
import { synthesisComparisonRows } from "../../components/metrics/synthesisComparisonRows";
import { useFirstVisit } from "../../components/useFirstVisit";
import { useLang } from "../../i18n/LanguageContext";
import type { Lang } from "../../i18n/LanguageContext";
import type { SynthesisComparisonState, Vec2 } from "../../types/engine";
import FeatureSpacePlot, { FeatureSpaceLegend } from "./FeatureSpacePlot";
import type { SynthesisLayer } from "./FeatureSpacePlot";
import { synthesisFlowStage, synthesisStageLayer, synthesisStageStep } from "./flowStage";
import { SYNTH_GATING, SYNTH_STAGE_PROMPT, SYNTH_THESIS } from "./guidedCopy";
import { cloneSynthesisState, SYNTH_PRESETS } from "./presets";
import type { SynthesisPreset } from "./presets";

const GUIDE_KEY = "md-synthesis-playground-guide-seen";

const L = {
  ko: {
    title: "특징 공간을 직접 구성하세요",
    subtitle:
      "점 하나는 이미지 한 장의 교육용 2차원 특징입니다. 실제 평가에서는 명시한 encoder 특징을 사용합니다.",
    step: (n: number) => `단계 ${n}/3`,
    actions: "편집 동작",
    undo: "실행취소",
    clear: "선택 레이어 비우기",
    reset: "빈 상태로 초기화",
    examples: "예시 불러오기",
    presets: "Synthesis preset",
    layer: "편집 레이어",
    reference: "Reference",
    a: "예측 A",
    b: "예측 B",
    metrics: "실시간 지표 (A 대 B)",
    advanced: "고급: 지지집합 이웃 수 k",
    dismiss: "닫기",
    showGuide: "안내 다시 보기",
    edited: "직접 편집",
  },
  en: {
    title: "Build the feature space from scratch",
    subtitle:
      "Each point is a toy 2D feature for one image. A real evaluation uses features from a named encoder.",
    step: (n: number) => `Step ${n} of 3`,
    actions: "Edit actions",
    undo: "Undo",
    clear: "Clear selected layer",
    reset: "Reset to empty",
    examples: "Load an example",
    presets: "Synthesis presets",
    layer: "Editing layer",
    reference: "Reference",
    a: "Prediction A",
    b: "Prediction B",
    metrics: "Live metrics (A vs B)",
    advanced: "Advanced: support-neighbor count k",
    dismiss: "Dismiss",
    showGuide: "Show guide again",
    edited: "Edited",
  },
} as const;

function emptyState(): SynthesisComparisonState {
  return { reference: [], samplesA: [], samplesB: [], k: 1 };
}

function layerPoints(state: SynthesisComparisonState, layer: SynthesisLayer): readonly Vec2[] {
  if (layer === "reference") return state.reference;
  return layer === "A" ? state.samplesA : state.samplesB;
}

function replaceLayer(
  state: SynthesisComparisonState,
  layer: SynthesisLayer,
  points: Vec2[],
): SynthesisComparisonState {
  if (layer === "reference") return { ...state, reference: points };
  if (layer === "A") return { ...state, samplesA: points };
  return { ...state, samplesB: points };
}

function normalizeSupportK(
  state: SynthesisComparisonState,
): SynthesisComparisonState {
  const smallestLayer = Math.min(
    state.reference.length,
    state.samplesA.length,
    state.samplesB.length,
  );
  return state.k < smallestLayer ? state : { ...state, k: 1 };
}

const pageStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-5)",
  color: "var(--c-text)",
  fontFamily: "var(--font-ui)",
};

const splitStyle: CSSProperties = {
  display: "grid",
  gap: "var(--space-5)",
  alignItems: "start",
};

const panelStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-3)",
  padding: "var(--space-4)",
  background: "var(--c-surface)",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-md)",
};

const rowStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--space-2)",
  alignItems: "center",
};

const buttonStyle: CSSProperties = {
  padding: "var(--space-2) var(--space-3)",
  background: "var(--c-surface-2)",
  color: "var(--c-text)",
  border: "1px solid var(--c-border)",
  borderRadius: "var(--radius-sm)",
  font: "var(--text-sm) var(--font-ui)",
  cursor: "pointer",
};

const activeButtonStyle: CSSProperties = {
  ...buttonStyle,
  border: "1px solid var(--c-pred-a)",
  boxShadow: "0 0 0 2px color-mix(in srgb, var(--c-pred-a) 24%, transparent)",
};

const headingStyle: CSSProperties = {
  margin: 0,
  fontSize: "var(--text-lg)",
};

const noteStyle: CSSProperties = {
  margin: 0,
  color: "var(--c-text-dim)",
  fontSize: "var(--text-sm)",
  lineHeight: 1.55,
};

function presetLabel(preset: SynthesisPreset, lang: Lang) {
  return lang === "ko" ? preset.labelKo : preset.label;
}

function presetDescription(preset: SynthesisPreset, lang: Lang) {
  return lang === "ko" ? preset.descriptionKo : preset.description;
}

export default function SynthesisPlayground() {
  const { lang } = useLang();
  const t = L[lang];
  const [state, setState] = useState<SynthesisComparisonState>(emptyState);
  const [history, setHistory] = useState<SynthesisComparisonState[]>([]);
  const [manualLayer, setManualLayer] = useState<SynthesisLayer>("reference");
  const [activePresetId, setActivePresetId] = useState("");
  const { seen, markSeen, reset: resetGuide } = useFirstVisit(GUIDE_KEY);
  const stage = synthesisFlowStage(state);
  const isCompare = stage === "compare";
  const activeLayer = isCompare ? manualLayer : synthesisStageLayer(stage)!;
  const rows = isCompare ? synthesisComparisonRows(state) : [];
  const activePreset = SYNTH_PRESETS.find((preset) => preset.id === activePresetId);
  const canUseK2 = Math.min(
    state.reference.length,
    state.samplesA.length,
    state.samplesB.length,
  ) > 2;

  const mutate = (next: SynthesisComparisonState, detach = true) => {
    setHistory((previous) => [...previous, cloneSynthesisState(state)]);
    setState(cloneSynthesisState(normalizeSupportK(next)));
    if (detach) setActivePresetId("");
  };

  const addPoint = (layer: SynthesisLayer, point: Vec2) => {
    mutate(replaceLayer(state, layer, [...layerPoints(state, layer), point]));
  };

  const clearLayer = () => mutate(replaceLayer(state, activeLayer, []));

  const undo = () => {
    const previous = history.at(-1);
    if (!previous) return;
    setState(normalizeSupportK(previous));
    setHistory((items) => items.slice(0, -1));
    setActivePresetId("");
  };

  const reset = () => {
    mutate(emptyState());
    setManualLayer("reference");
  };

  const loadPreset = (preset: SynthesisPreset) => {
    setHistory((previous) => [...previous, cloneSynthesisState(state)]);
    setState(cloneSynthesisState(preset.state));
    setActivePresetId(preset.id);
    setManualLayer("A");
  };

  return (
    <main style={pageStyle}>
      <style>{`
        .synth-pg-split { display:grid; grid-template-columns:minmax(0,1.1fr) minmax(320px,.9fr); }
        .synth-preset-row { display:grid; grid-template-columns:repeat(4,minmax(132px,1fr)); gap:var(--space-2); }
        .synth-thesis-banner { display:flex; align-items:center; gap:var(--space-2); }
        .synth-thesis-banner > span { flex:1 1 auto; }
        .synth-thesis-banner > button { flex:0 0 auto; }
        @media (max-width:820px) {
          .synth-pg-split { grid-template-columns:minmax(0,1fr); }
          .synth-preset-row { grid-template-columns:repeat(2,minmax(0,1fr)); }
        }
        @media (max-width:460px) {
          .synth-preset-row { grid-template-columns:minmax(0,1fr); }
          .synth-pg-table table { table-layout:fixed; }
          .synth-pg-table th, .synth-pg-table td { padding:var(--space-2) !important; }
          .synth-pg-table th:first-child { width:58%; white-space:normal !important; font-size:var(--text-xs) !important; }
          .synth-pg-table th:not(:first-child), .synth-pg-table td { width:21%; }
          .synth-pg-table td { font-size:var(--text-xs); }
          .synth-pg-table tbody th > div { display:none; }
          .synth-pg-table [data-role="metric-name"] { display:block; margin-bottom:var(--space-1); }
          .synth-thesis-banner { align-items:flex-start; }
        }
      `}</style>
      <header>
        <h2 style={headingStyle}>{t.title}</h2>
        <p style={noteStyle}>{t.subtitle}</p>
      </header>
      <section style={panelStyle}>
        <h3 style={headingStyle}>{t.examples}</h3>
        <div className="synth-preset-row" role="group" aria-label={t.presets}>
          {SYNTH_PRESETS.map((preset) => (
            <button
              type="button"
              key={preset.id}
              aria-pressed={activePresetId === preset.id}
              style={activePresetId === preset.id ? activeButtonStyle : buttonStyle}
              onClick={() => loadPreset(preset)}
              title={presetDescription(preset, lang)}
            >
              {presetLabel(preset, lang)}
            </button>
          ))}
        </div>
        {activePreset ? <p style={noteStyle}>{presetDescription(activePreset, lang)}</p> : null}
      </section>

      <div className="synth-pg-split" style={splitStyle}>
        <section style={panelStyle}>
          <span
            style={{
              alignSelf: "flex-start",
              padding: "var(--space-1) var(--space-2)",
              border: "1px solid var(--c-border)",
              borderRadius: "var(--radius-full)",
              color: "var(--c-text-dim)",
              fontSize: "var(--text-xs)",
            }}
          >
            {t.step(synthesisStageStep(stage))}
          </span>
          {!isCompare ? <p style={noteStyle}>{SYNTH_STAGE_PROMPT[stage][lang]}</p> : null}
          <FeatureSpacePlot state={state} activeLayer={activeLayer} onAddPoint={addPoint} />
          <FeatureSpaceLegend />
          <div style={rowStyle} role="group" aria-label={t.layer}>
            {([
              ["reference", t.reference],
              ["A", t.a],
              ["B", t.b],
            ] as const).map(([layer, label]) => (
              <button
                key={layer}
                type="button"
                disabled={!isCompare && activeLayer !== layer}
                aria-pressed={activeLayer === layer}
                style={activeLayer === layer ? activeButtonStyle : buttonStyle}
                onClick={() => setManualLayer(layer)}
              >
                {label}
              </button>
            ))}
          </div>
          <div style={rowStyle} role="group" aria-label={t.actions}>
            <button type="button" style={buttonStyle} disabled={history.length === 0} onClick={undo}>{t.undo}</button>
            <button type="button" style={buttonStyle} onClick={clearLayer}>{t.clear}</button>
            <button type="button" style={buttonStyle} onClick={reset}>{t.reset}</button>
          </div>
        </section>

        <section style={panelStyle} aria-live="polite">
          <h3 style={headingStyle}>{t.metrics}</h3>
          {!isCompare ? <p style={noteStyle}>{SYNTH_GATING[lang]}</p> : (
            <>
              {!seen ? (
                <aside className="synth-thesis-banner" style={{ ...noteStyle, padding: "var(--space-3)", borderLeft: "3px solid var(--c-warn)", background: "var(--c-surface-2)" }}>
                  <span>{SYNTH_THESIS[lang]}</span>
                  <button type="button" style={buttonStyle} onClick={markSeen}>{t.dismiss}</button>
                </aside>
              ) : (
                <button type="button" style={buttonStyle} onClick={resetGuide}>{t.showGuide}</button>
              )}
              <DisagreementInsight rows={rows} />
              <div className="synth-pg-table">
                <MetricTable rows={rows} showRelativeCue showBars />
              </div>
              <label style={noteStyle}>
                {t.advanced}
                <select
                  value={state.k}
                  onChange={(event) => mutate({ ...state, k: Number(event.target.value) })}
                  style={{ ...buttonStyle, marginLeft: "var(--space-2)" }}
                >
                  <option value={1}>1</option>
                  <option value={2} disabled={!canUseK2}>2</option>
                </select>
              </label>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
