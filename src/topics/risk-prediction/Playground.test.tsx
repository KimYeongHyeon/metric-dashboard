import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "../../i18n/LanguageContext";
import RiskPredictionPlayground from "./Playground";

describe("RiskPredictionPlayground", () => {
  it("boots empty and loads a preset into live comparison", () => {
    render(
      <LanguageProvider>
        <RiskPredictionPlayground />
      </LanguageProvider>,
    );
    expect(screen.getByText("단계 1/3")).toBeInTheDocument();
    fireEvent.click(screen.getByText("예시 불러오기"));
    fireEvent.click(screen.getByText("순위와 calibration"));
    expect(screen.getByText("단계 3/3")).toBeInTheDocument();
    expect(screen.getByText("C-index")).toBeInTheDocument();
    expect(screen.getByText("Brier score")).toBeInTheDocument();
  });
});
