import { describe, expect, it } from "vitest";
import { TOPICS } from "../app/topicRegistry";
import {
  buildWikiDocument,
  renderWikiHtml,
  renderWikiMarkdown,
} from "./wiki";

describe("agent Markdown Wiki", () => {
  const document = buildWikiDocument(TOPICS);
  const markdown = renderWikiMarkdown(document);
  const html = renderWikiHtml(document);

  it("indexes every available topic in registry order", () => {
    expect(document.topics.map((topic) => topic.id)).toEqual([
      "classification",
      "regression",
      "segmentation",
      "detection",
      "report-generation",
    ]);
  });

  it("assigns unique stable IDs to topics, metrics, and scenarios", () => {
    expect(new Set(document.allStableIds).size).toBe(document.allStableIds.length);
    expect(document.allStableIds).toContain("topic-segmentation");
    expect(document.allStableIds).toContain("metric-segmentation-hd95");
    expect(document.allStableIds.some((id) => id.startsWith("scenario-"))).toBe(true);
  });

  it("renders bilingual metric content, formulas, and searchable aliases", () => {
    expect(markdown).toContain("metric-segmentation-hd95");
    expect(markdown).toContain("95th-percentile Hausdorff");
    expect(markdown).toContain("경계");
    expect(markdown).toContain("```math");
    expect(markdown).toContain("Aliases:");
    expect(markdown).toContain("### 한국어");
    expect(markdown).toContain("### English");
  });

  it("renders every source metric and scenario without serializing engine state", () => {
    for (const topic of document.topics) {
      const source = TOPICS.find((candidate) => candidate.id === topic.id);
      expect(topic.metrics).toHaveLength((source?.learn ?? source?.learnKo)?.sections.length ?? 0);
      expect(topic.scenarios).toHaveLength((source?.scenarios ?? source?.scenariosKo)?.length ?? 0);
      for (const metric of topic.metrics) {
        expect(markdown).toContain(metric.stableId);
        expect(markdown).toContain(metric.ko.title);
        expect(markdown).toContain(metric.en.title);
      }
      for (const scenario of topic.scenarios) {
        expect(markdown).toContain(scenario.stableId);
        expect(markdown).toContain(scenario.ko.clinical.situation);
        expect(markdown).toContain(scenario.en.clinical.situation);
      }
    }
    expect(markdown).not.toContain('"predictions":');
    expect(markdown).not.toContain('"grid":');
  });

  it("renders a script-free Wikipedia-style HTML mirror", () => {
    expect(html).toContain('rel="alternate" type="text/markdown" href="./wiki.md"');
    expect(html).toContain('id="metric-segmentation-hd95"');
    expect(html).toContain('href="./wiki.md"');
    expect(html).toContain("<nav");
    expect(html).toContain("<article");
    expect(html).toContain('<math xmlns="http://www.w3.org/1998/Math/MathML"');
    expect(html).toContain("<mfrac>");
    expect(html).not.toContain('<pre class="formula">');
    expect(html).not.toContain("<script");
  });

  it("is deterministic and newline-terminated", () => {
    expect(renderWikiMarkdown(document)).toBe(markdown);
    expect(renderWikiHtml(document)).toBe(html);
    expect(markdown.endsWith("\n")).toBe(true);
    expect(html.endsWith("\n")).toBe(true);
  });
});
