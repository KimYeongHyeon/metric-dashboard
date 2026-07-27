import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "../../i18n/LanguageContext";
import { ReaderAutomationBiasFigure } from "./ReaderStudyFigures";

describe("ReaderStudyFigures mobile layout", () => {
  it("keeps transition copy outside the metric bar", () => {
    const { container } = render(
      <LanguageProvider initialLang="ko">
        <ReaderAutomationBiasFigure />
      </LanguageProvider>,
    );
    const detail = container.querySelector<SVGTextElement>(".transition-detail");
    const bar = container.querySelector<SVGRectElement>(".transition-bar");
    const mobileCss = container.querySelector("style")?.textContent?.split("@media")[1] ?? "";
    const labelSize = Number(
      mobileCss.match(/\.reader-metric-figure \.label\s*{[^}]*font-size:\s*(\d+)px/)?.[1],
    );
    const subtitleSize = Number(
      mobileCss.match(/\.reader-metric-figure \.subtitle\s*{[^}]*font-size:\s*(\d+)px/)?.[1],
    );

    expect(labelSize).toBeLessThanOrEqual(18);
    expect(Number(detail?.getAttribute("y")) - subtitleSize).toBeGreaterThanOrEqual(
      Number(bar?.getAttribute("y")) + Number(bar?.getAttribute("height")),
    );
  });
});
