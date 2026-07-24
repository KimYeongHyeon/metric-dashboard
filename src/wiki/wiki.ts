import { renderToString } from "katex";
import { messages } from "../i18n/messages";
import type { Lang } from "../i18n/LanguageContext";
import type {
  ClinicalContext,
  Complementarity,
  LearnContent,
  MetricSection,
  Scenario,
  Topic,
} from "../types/topic";

const CANONICAL_URL = "https://snubilab.github.io/metric-dashboard/wiki.md";

export interface LocalizedMetric {
  title: string;
  meaning: string;
  features: string[];
  caveats: string[];
  complements?: string;
}

export interface ScenarioCopy {
  title: string;
  clinical: ClinicalContext;
  teachingPoint: string;
  reference?: string;
}

export interface WikiMetric {
  id: string;
  stableId: string;
  formula?: string;
  aliases: string[];
  ko: LocalizedMetric;
  en: LocalizedMetric;
}

export interface WikiScenario {
  id: string;
  stableId: string;
  ko: ScenarioCopy;
  en: ScenarioCopy;
}

export interface WikiTopic {
  id: string;
  stableId: string;
  koTitle: string;
  enTitle: string;
  koIntro: string;
  enIntro: string;
  koComplementarity?: Complementarity;
  enComplementarity?: Complementarity;
  metrics: WikiMetric[];
  scenarios: WikiScenario[];
}

export interface WikiDocument {
  schemaVersion: 1;
  topics: WikiTopic[];
  allStableIds: string[];
}

function learnFor(topic: Topic, lang: Lang): LearnContent | undefined {
  return lang === "ko"
    ? topic.learnKo ?? topic.learn
    : topic.learn ?? topic.learnKo;
}

function scenariosFor(topic: Topic, lang: Lang): Scenario[] {
  return lang === "ko"
    ? topic.scenariosKo ?? topic.scenarios ?? []
    : topic.scenarios ?? topic.scenariosKo ?? [];
}

function topicTitle(topic: Topic, lang: Lang): string {
  return messages[lang][`topicTitle.${topic.id}`] ?? topic.title;
}

function metricSection(topic: Topic, lang: Lang, id: string): MetricSection {
  const localized = learnFor(topic, lang)?.sections.find((section) => section.id === id);
  const fallback = learnFor(topic, lang === "ko" ? "en" : "ko")?.sections.find(
    (section) => section.id === id,
  );
  const section = localized ?? fallback;
  if (!section) {
    throw new Error(`Missing Wiki metric section: ${topic.id}/${id}/${lang}`);
  }
  return section;
}

function scenario(topic: Topic, lang: Lang, id: string): Scenario {
  const localized = scenariosFor(topic, lang).find((entry) => entry.id === id);
  const fallback = scenariosFor(topic, lang === "ko" ? "en" : "ko").find(
    (entry) => entry.id === id,
  );
  const entry = localized ?? fallback;
  if (!entry) {
    throw new Error(`Missing Wiki scenario: ${topic.id}/${id}/${lang}`);
  }
  return entry;
}

function metricCopy(section: MetricSection): LocalizedMetric {
  return {
    title: section.title,
    meaning: section.meaning,
    features: section.features,
    caveats: section.caveats,
    complements: section.complements,
  };
}

function scenarioCopy(entry: Scenario): ScenarioCopy {
  return {
    title: entry.title,
    clinical: entry.clinical,
    teachingPoint: entry.teachingPoint,
    reference: entry.reference,
  };
}

function parentheticalAliases(title: string): string[] {
  return [...title.matchAll(/\(([^)]+)\)/g)].flatMap((match) =>
    match[1].split(/[/,]/).map((alias) => alias.trim()).filter(Boolean),
  );
}

function unique(values: readonly string[]): string[] {
  return [...new Set(values.map((value) => value.trim()).filter(Boolean))];
}

function buildMetric(topic: Topic, source: MetricSection): WikiMetric {
  const ko = metricCopy(metricSection(topic, "ko", source.id));
  const en = metricCopy(metricSection(topic, "en", source.id));
  return {
    id: source.id,
    stableId: `metric-${topic.id}-${source.id}`,
    formula: source.formula,
    aliases: unique([
      source.id,
      source.id.toUpperCase(),
      en.title,
      ko.title,
      ...parentheticalAliases(en.title),
      ...parentheticalAliases(ko.title),
    ]),
    ko,
    en,
  };
}

function buildScenario(topic: Topic, source: Scenario): WikiScenario {
  return {
    id: source.id,
    stableId: `scenario-${topic.id}-${source.id}`,
    ko: scenarioCopy(scenario(topic, "ko", source.id)),
    en: scenarioCopy(scenario(topic, "en", source.id)),
  };
}

export function buildWikiDocument(topics: readonly Topic[]): WikiDocument {
  const wikiTopics = topics.flatMap((topic) => {
    const canonicalLearn = topic.learn ?? topic.learnKo;
    if (topic.status !== "available" || !canonicalLearn) {
      return [];
    }
    const canonicalScenarios = topic.scenarios ?? topic.scenariosKo ?? [];
    const koLearn = learnFor(topic, "ko") as LearnContent;
    const enLearn = learnFor(topic, "en") as LearnContent;
    return [{
      id: topic.id,
      stableId: `topic-${topic.id}`,
      koTitle: topicTitle(topic, "ko"),
      enTitle: topicTitle(topic, "en"),
      koIntro: koLearn.intro,
      enIntro: enLearn.intro,
      koComplementarity: koLearn.complementarity,
      enComplementarity: enLearn.complementarity,
      metrics: canonicalLearn.sections.map((section) => buildMetric(topic, section)),
      scenarios: canonicalScenarios.map((entry) => buildScenario(topic, entry)),
    }];
  });
  const allStableIds = wikiTopics.flatMap((topic) => [
    topic.stableId,
    ...topic.metrics.map((metric) => metric.stableId),
    ...topic.scenarios.map((entry) => entry.stableId),
  ]);
  if (new Set(allStableIds).size !== allStableIds.length) {
    throw new Error("Wiki stable IDs must be unique");
  }
  return { schemaVersion: 1, topics: wikiTopics, allStableIds };
}

function tableCell(value: string): string {
  return value.replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

function markdownList(items: readonly string[]): string {
  return items.map((item) => `- ${item}`).join("\n");
}

function renderMetricMarkdown(topic: WikiTopic, metric: WikiMetric): string {
  const lines = [
    `## ${metric.ko.title} / ${metric.en.title}`,
    "",
    `<a id="${metric.stableId}"></a>`,
    "",
    `- **Stable ID:** \`${metric.stableId}\``,
    `- **Aliases:** ${metric.aliases.join(", ")}`,
    `- **Task:** \`${topic.id}\``,
    "",
  ];
  if (metric.formula) {
    lines.push("### Formula", "", "```math", metric.formula, "```", "");
  }
  lines.push(
    "### 한국어",
    "",
    metric.ko.meaning,
    "",
    "#### 특징",
    "",
    markdownList(metric.ko.features),
    "",
    "#### 주의점",
    "",
    markdownList(metric.ko.caveats),
    "",
  );
  if (metric.ko.complements) {
    lines.push("#### 함께 보는 지표", "", metric.ko.complements, "");
  }
  lines.push(
    "### English",
    "",
    metric.en.meaning,
    "",
    "#### Features",
    "",
    markdownList(metric.en.features),
    "",
    "#### Caveats",
    "",
    markdownList(metric.en.caveats),
    "",
  );
  if (metric.en.complements) {
    lines.push("#### Complements", "", metric.en.complements, "");
  }
  return lines.join("\n");
}

function renderComplementarityMarkdown(
  title: string,
  complementarity: Complementarity | undefined,
): string {
  if (!complementarity) {
    return "";
  }
  const lines = [`### ${title}`, "", complementarity.intro, ""];
  if (complementarity.pairs.length > 0) {
    lines.push(
      "| Blind spot | Metric with the blind spot | Caught by |",
      "|---|---|---|",
      ...complementarity.pairs.map((pair) =>
        `| ${tableCell(pair.blindSpot)} | ${tableCell(pair.blindMetric)} | ${tableCell(pair.caughtBy)} |`
      ),
      "",
    );
  }
  if (complementarity.benchmarks.length > 0) {
    lines.push(
      "| Benchmark | Task | Combination | Perspective |",
      "|---|---|---|---|",
      ...complementarity.benchmarks.map((benchmark) =>
        `| ${tableCell(benchmark.name)} | ${tableCell(benchmark.task)} | ${tableCell(benchmark.combination)} | ${tableCell(benchmark.perspective)} |`
      ),
      "",
    );
  }
  return lines.join("\n");
}

function renderScenarioLocale(
  heading: string,
  copy: ScenarioCopy,
): string {
  return [
    `#### ${heading}`,
    "",
    `- **Situation:** ${copy.clinical.situation}`,
    `- **Modality:** ${copy.clinical.modality}`,
    `- **At stake:** ${copy.clinical.atStake}`,
    `- **Consequence:** ${copy.clinical.consequence}`,
    "",
    copy.teachingPoint,
    "",
    ...(copy.reference ? [`**Reference:** ${copy.reference}`, ""] : []),
  ].join("\n");
}

function renderScenarioMarkdown(topic: WikiTopic, entry: WikiScenario): string {
  return [
    `### ${entry.ko.title} / ${entry.en.title}`,
    "",
    `<a id="${entry.stableId}"></a>`,
    "",
    `- **Stable ID:** \`${entry.stableId}\``,
    `- **Task:** \`${topic.id}\``,
    "",
    renderScenarioLocale("한국어", entry.ko),
    renderScenarioLocale("English", entry.en),
  ].join("\n");
}

function renderTopicMarkdown(topic: WikiTopic): string {
  const lines = [
    `# ${topic.koTitle} / ${topic.enTitle}`,
    "",
    `<a id="${topic.stableId}"></a>`,
    "",
    `**Stable ID:** \`${topic.stableId}\``,
    "",
    "### 한국어 개요",
    "",
    topic.koIntro,
    "",
    "### English overview",
    "",
    topic.enIntro,
    "",
    ...topic.metrics.map((metric) => renderMetricMarkdown(topic, metric)),
  ];
  if (topic.koComplementarity || topic.enComplementarity) {
    lines.push(
      "## 지표 보완 관계 / Metric relationships",
      "",
      renderComplementarityMarkdown("한국어", topic.koComplementarity),
      renderComplementarityMarkdown("English", topic.enComplementarity),
    );
  }
  if (topic.scenarios.length > 0) {
    lines.push(
      "## 임상 시나리오 / Clinical scenarios",
      "",
      ...topic.scenarios.map((entry) => renderScenarioMarkdown(topic, entry)),
    );
  }
  return lines.filter((line, index, array) =>
    line !== "" || index === 0 || array[index - 1] !== ""
  ).join("\n");
}

export function renderWikiMarkdown(document: WikiDocument): string {
  const lines = [
    "---",
    "title: Metric Dashboard Wiki",
    "description: Bilingual medical-imaging and ML evaluation metric reference for humans and agents",
    `schema_version: ${document.schemaVersion}`,
    `canonical_url: ${CANONICAL_URL}`,
    "---",
    "",
    "# Metric Dashboard Wiki",
    "",
    "Medical-imaging and machine-learning evaluation metrics in one bilingual, machine-readable document.",
    "",
    "> No single metric is universally preferable. A metric reveals a particular failure mode, so conclusions depend on what is measured.",
    "",
    "## Agent usage",
    "",
    `- Fetch the complete document from \`${CANONICAL_URL}\`.`,
    "- Search metric names, abbreviations, Korean and English titles, formulas, caveats, complements, clinical situations, and references.",
    "- Cite the Stable ID of the relevant topic, metric, or scenario.",
    "- This file requires no JavaScript execution.",
    "",
    "## Topic index",
    "",
    "| Topic | Stable ID | Metrics | Scenarios |",
    "|---|---|---:|---:|",
    ...document.topics.map((topic) =>
      `| [${tableCell(`${topic.koTitle} / ${topic.enTitle}`)}](#${topic.stableId}) | \`${topic.stableId}\` | ${topic.metrics.length} | ${topic.scenarios.length} |`
    ),
    "",
    ...document.topics.map(renderTopicMarkdown),
  ];
  return `${lines.join("\n").trimEnd()}\n`;
}

function html(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function htmlList(items: readonly string[]): string {
  return `<ul>${items.map((item) => `<li>${html(item)}</li>`).join("")}</ul>`;
}

function renderMetricLocaleHtml(
  lang: "한국어" | "English",
  copy: LocalizedMetric,
): string {
  return [
    `<section class="locale" lang="${lang === "한국어" ? "ko" : "en"}">`,
    `<h4>${lang}</h4>`,
    `<p>${html(copy.meaning)}</p>`,
    `<h5>${lang === "한국어" ? "특징" : "Features"}</h5>`,
    htmlList(copy.features),
    `<h5>${lang === "한국어" ? "주의점" : "Caveats"}</h5>`,
    htmlList(copy.caveats),
    ...(copy.complements
      ? [
          `<h5>${lang === "한국어" ? "함께 보는 지표" : "Complements"}</h5>`,
          `<p>${html(copy.complements)}</p>`,
        ]
      : []),
    "</section>",
  ].join("");
}

function renderMetricHtml(topic: WikiTopic, metric: WikiMetric): string {
  return [
    `<section class="metric">`,
    `<h3 id="${html(metric.stableId)}">${html(metric.ko.title)} <span>/ ${html(metric.en.title)}</span></h3>`,
    `<dl class="fields"><dt>Stable ID</dt><dd><code>${html(metric.stableId)}</code></dd><dt>Aliases</dt><dd>${html(metric.aliases.join(", "))}</dd><dt>Task</dt><dd><code>${html(topic.id)}</code></dd></dl>`,
    ...(metric.formula
      ? [
          `<h4>Formula</h4><div class="formula">${renderToString(metric.formula, {
            displayMode: true,
            output: "mathml",
          })}</div>`,
        ]
      : []),
    renderMetricLocaleHtml("한국어", metric.ko),
    renderMetricLocaleHtml("English", metric.en),
    "</section>",
  ].join("");
}

function renderComplementarityHtml(
  title: string,
  complementarity: Complementarity | undefined,
): string {
  if (!complementarity) {
    return "";
  }
  const pairRows = complementarity.pairs.map((pair) =>
    `<tr><td>${html(pair.blindSpot)}</td><td>${html(pair.blindMetric)}</td><td>${html(pair.caughtBy)}</td></tr>`
  ).join("");
  const benchmarkRows = complementarity.benchmarks.map((benchmark) =>
    `<tr><td>${html(benchmark.name)}</td><td>${html(benchmark.task)}</td><td>${html(benchmark.combination)}</td><td>${html(benchmark.perspective)}</td></tr>`
  ).join("");
  return [
    `<section class="locale"><h3>${html(title)}</h3><p>${html(complementarity.intro)}</p>`,
    ...(pairRows
      ? [`<table><thead><tr><th>Blind spot</th><th>Metric</th><th>Caught by</th></tr></thead><tbody>${pairRows}</tbody></table>`]
      : []),
    ...(benchmarkRows
      ? [`<table><thead><tr><th>Benchmark</th><th>Task</th><th>Combination</th><th>Perspective</th></tr></thead><tbody>${benchmarkRows}</tbody></table>`]
      : []),
    "</section>",
  ].join("");
}

function renderScenarioLocaleHtml(title: string, copy: ScenarioCopy): string {
  return [
    `<section class="locale"><h4>${html(title)}</h4>`,
    `<dl class="fields"><dt>Situation</dt><dd>${html(copy.clinical.situation)}</dd><dt>Modality</dt><dd>${html(copy.clinical.modality)}</dd><dt>At stake</dt><dd>${html(copy.clinical.atStake)}</dd><dt>Consequence</dt><dd>${html(copy.clinical.consequence)}</dd></dl>`,
    `<p>${html(copy.teachingPoint)}</p>`,
    ...(copy.reference ? [`<p><strong>Reference:</strong> ${html(copy.reference)}</p>`] : []),
    "</section>",
  ].join("");
}

function renderScenarioHtml(topic: WikiTopic, entry: WikiScenario): string {
  return [
    `<section class="scenario">`,
    `<h3 id="${html(entry.stableId)}">${html(entry.ko.title)} <span>/ ${html(entry.en.title)}</span></h3>`,
    `<p><strong>Stable ID:</strong> <code>${html(entry.stableId)}</code> · <strong>Task:</strong> <code>${html(topic.id)}</code></p>`,
    renderScenarioLocaleHtml("한국어", entry.ko),
    renderScenarioLocaleHtml("English", entry.en),
    "</section>",
  ].join("");
}

function renderTopicHtml(topic: WikiTopic): string {
  return [
    `<article class="topic">`,
    `<h2 id="${html(topic.stableId)}">${html(topic.koTitle)} <span>/ ${html(topic.enTitle)}</span></h2>`,
    `<p><strong>Stable ID:</strong> <code>${html(topic.stableId)}</code></p>`,
    `<section class="locale"><h3>한국어 개요</h3><p>${html(topic.koIntro)}</p></section>`,
    `<section class="locale"><h3>English overview</h3><p>${html(topic.enIntro)}</p></section>`,
    ...topic.metrics.map((metric) => renderMetricHtml(topic, metric)),
    ...(topic.koComplementarity || topic.enComplementarity
      ? [
          `<section class="relationships"><h3>지표 보완 관계 / Metric relationships</h3>${renderComplementarityHtml("한국어", topic.koComplementarity)}${renderComplementarityHtml("English", topic.enComplementarity)}</section>`,
        ]
      : []),
    ...(topic.scenarios.length
      ? [
          `<section class="scenarios"><h3>임상 시나리오 / Clinical scenarios</h3>${topic.scenarios.map((entry) => renderScenarioHtml(topic, entry)).join("")}</section>`,
        ]
      : []),
    "</article>",
  ].join("");
}

const WIKI_CSS = `
:root{--ink:#202122;--muted:#54595d;--faint:#72777d;--line:#a2a9b1;--soft:#eaecf0;--link:#36c;--paper:#fff;--code:#f8f9fa;--sans:-apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans KR",sans-serif;--serif:"Times New Roman","Noto Serif KR",serif;--mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;color:var(--ink);background:var(--paper);font:15px/1.65 var(--sans)}a{color:var(--link);text-decoration:none}a:hover{text-decoration:underline}:focus-visible{outline:2px solid var(--link);outline-offset:2px}
.site-header{display:grid;grid-template-columns:230px minmax(0,1fr) auto;align-items:center;gap:24px;min-height:56px;padding:8px 28px;border-bottom:1px solid var(--soft)}.brand{color:var(--ink);font-weight:700}.brand small{display:block;color:var(--muted);font-weight:400}.endpoint{width:fit-content;padding:6px 9px;border:1px solid var(--soft);background:var(--code);font:12px var(--mono)}.site-header nav{font-size:13px;white-space:nowrap}
.layout{display:grid;grid-template-columns:220px minmax(0,820px) 180px;gap:36px;align-items:start;max-width:1320px;margin:auto;padding:30px 28px 80px}.toc,.document-meta{position:sticky;top:24px;font-size:13px}.toc h2,.document-meta h2{margin:0 0 10px;padding-bottom:6px;border-bottom:1px solid var(--soft);font:600 13px var(--sans)}.toc ol{margin:0;padding-left:20px}.toc li{margin:4px 0}.document-meta dl{margin:0}.document-meta dt{margin-top:10px;color:var(--muted);font-weight:600}.document-meta dd{margin:2px 0;overflow-wrap:anywhere}
.wiki{min-width:0;max-width:100%;overflow-wrap:anywhere}.wiki>h1{margin:0;padding-bottom:5px;border-bottom:1px solid var(--line);font:400 32px/1.2 var(--serif)}.subtitle{display:flex;justify-content:space-between;gap:16px;margin:6px 0 18px;color:var(--muted);font-size:12px}.thesis{margin:16px 0;padding-left:14px;border-left:3px solid var(--line);color:var(--muted)}
.topic,.metric,.scenario,.relationships,.scenarios,.locale{min-width:0;max-width:100%}.topic>h2{margin:38px 0 12px;padding-bottom:4px;border-bottom:1px solid var(--line);font:400 25px/1.25 var(--serif)}h2 span,h3 span{color:var(--muted);font-weight:400}.metric>h3,.scenario>h3,.relationships>h3,.scenarios>h3{margin:30px 0 10px;font:600 18px/1.35 var(--sans)}h4{margin:20px 0 7px;font-size:15px}h5{margin:16px 0 5px;font-size:13px}.locale{margin:16px 0}.locale p{margin:7px 0 12px}.locale ul{margin:6px 0 14px;padding-left:25px}
.fields{display:grid;grid-template-columns:max-content 1fr;gap:3px 12px;margin:10px 0 16px;padding:10px 13px;border:1px solid var(--soft);background:var(--code);font-size:12px}.fields dt{font-weight:600}.fields dd{margin:0;overflow-wrap:anywhere}.formula{margin:12px 0;padding:14px;overflow-x:auto;border:1px solid var(--soft);background:var(--code);font-size:16px}.formula math{min-width:max-content}
table{width:100%;margin:12px 0 18px;border-collapse:collapse;font-size:13px}th,td{padding:7px 9px;border:1px solid var(--line);text-align:left;vertical-align:top}th{background:var(--code)}code{font-family:var(--mono);font-size:.92em}.raw-link{font:12px var(--mono)}
@media(max-width:1050px){.layout{grid-template-columns:190px minmax(0,820px)}.document-meta{display:none}}@media(max-width:760px){.site-header{grid-template-columns:1fr auto;padding:10px 16px}.endpoint{grid-column:1/-1;grid-row:2;width:100%;overflow-x:auto}.layout{display:block;padding:22px 16px 60px}.toc{position:static;margin-bottom:28px}.wiki>h1{font-size:28px}.subtitle{display:block}.fields{grid-template-columns:1fr}.formula{max-width:100%}table{display:block;max-width:100%;overflow-x:auto;white-space:nowrap}.topic>h2{font-size:23px}}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
`;

export function renderWikiHtml(document: WikiDocument): string {
  const topicRows = document.topics.map((topic) =>
    `<tr><td><a href="#${html(topic.stableId)}">${html(topic.koTitle)} / ${html(topic.enTitle)}</a></td><td><code>${html(topic.stableId)}</code></td><td>${topic.metrics.length}</td><td>${topic.scenarios.length}</td></tr>`
  ).join("");
  const toc = document.topics.map((topic) =>
    `<li><a href="#${html(topic.stableId)}">${html(topic.koTitle)} / ${html(topic.enTitle)}</a><ol>${topic.metrics.map((metric) => `<li><a href="#${html(metric.stableId)}">${html(metric.ko.title)}</a></li>`).join("")}</ol></li>`
  ).join("");
  return `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Bilingual medical-imaging and ML evaluation metric reference">
  <link rel="alternate" type="text/markdown" href="./wiki.md">
  <title>Metric Dashboard Wiki</title>
  <style>${WIKI_CSS}</style>
</head>
<body>
  <header class="site-header">
    <a class="brand" href="./">Metric Dashboard Wiki<small>machine-readable metric reference</small></a>
    <code class="endpoint">GET /metric-dashboard/wiki.md</code>
    <nav><a href="./">Dashboard</a> · <a href="./wiki.md">Raw Markdown</a></nav>
  </header>
  <div class="layout">
    <nav class="toc" aria-label="문서 목차">
      <h2>목차</h2>
      <ol><li><a href="#agent-usage">Agent usage</a></li><li><a href="#topic-index">Topic index</a></li>${toc}</ol>
    </nav>
    <main class="wiki">
      <h1>Metric Dashboard Wiki</h1>
      <div class="subtitle"><span>의료영상 및 머신러닝 평가 지표 검색 문서</span><span>schema_version: ${document.schemaVersion}</span></div>
      <blockquote class="thesis">No single metric is universally preferable. A metric reveals a particular failure mode, so conclusions depend on what is measured.</blockquote>
      <section id="agent-usage"><h2>Agent usage</h2><ul><li>Fetch <code>${CANONICAL_URL}</code>.</li><li>Search names, aliases, formulas, caveats, complements, situations, and references.</li><li>Cite the Stable ID.</li><li>No JavaScript execution is required.</li></ul><a class="raw-link" href="./wiki.md">Raw Markdown → wiki.md</a></section>
      <section id="topic-index"><h2>Topic index</h2><table><thead><tr><th>Topic</th><th>Stable ID</th><th>Metrics</th><th>Scenarios</th></tr></thead><tbody>${topicRows}</tbody></table></section>
      ${document.topics.map(renderTopicHtml).join("")}
    </main>
    <aside class="document-meta" aria-label="문서 정보"><h2>문서 정보</h2><dl><dt>Canonical</dt><dd><a href="./wiki.md">wiki.md</a></dd><dt>Schema</dt><dd>${document.schemaVersion}</dd><dt>Languages</dt><dd>한국어 + English</dd><dt>Rendering</dt><dd>optional</dd><dt>JavaScript</dt><dd>none</dd><dt>Stable IDs</dt><dd>${document.allStableIds.length}</dd></dl></aside>
  </div>
</body>
</html>
`;
}
