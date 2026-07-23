import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "../../i18n/LanguageContext";
import { VLM_PRESETS } from "./presets";
import { VlmRankingBoard } from "./VlmRankingBoard";

describe("VlmRankingBoard", () => {
  it("renders a query-specific cue mark for every preset", () => {
    for (const preset of VLM_PRESETS) {
      const { container, unmount } = render(
        <LanguageProvider initialLang="en">
          <VlmRankingBoard state={preset.state} compact />
        </LanguageProvider>,
      );
      const visual = preset.state.queryVisual;
      expect(container.querySelector(`[data-query-visual="${visual}"]`)).toBeInTheDocument();
      expect(container.querySelector(`[data-query-mark="${visual}"]`)).toBeInTheDocument();
      unmount();
    }
  });
});
