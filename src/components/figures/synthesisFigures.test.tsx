import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "../../i18n/LanguageContext";
import {
  SynthesisFidFigure,
  SynthesisKidFigure,
  SynthesisPrecisionFigure,
  SynthesisRecallFigure,
} from "./SynthesisFigures";

describe("synthesis figures", () => {
  it("renders a visual, legend, and explanation for every metric", () => {
    for (const Figure of [SynthesisFidFigure, SynthesisKidFigure, SynthesisPrecisionFigure, SynthesisRecallFigure]) {
      const { unmount } = render(
        <LanguageProvider initialLang="en"><Figure /></LanguageProvider>,
      );
      expect(screen.getByRole("img", { name: /feature space/i })).toBeInTheDocument();
      expect(screen.getByText("Reference")).toBeInTheDocument();
      expect(screen.getByText("Prediction A")).toBeInTheDocument();
      expect(screen.getByText("Prediction B")).toBeInTheDocument();
      unmount();
    }
  });
});
