import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "../../i18n/LanguageContext";
import { presetState } from "../../topics/synthesis/scenarioData";
import SynthesisMetricSim from "./SynthesisMetricSim";

describe("SynthesisMetricSim", () => {
  it("recomputes the spotlight metric when a sample moves", async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider initialLang="en">
        <SynthesisMetricSim config={{ kind: "synth-feature-space", initialState: presetState("mode-collapse"), spotlightMetric: "fid" }} />
      </LanguageProvider>,
    );
    const before = screen.getByText(/Current prediction A · FID:/).textContent;
    await user.click(screen.getByRole("button", { name: /Move one/ }));
    expect(screen.getByText(/Current prediction A · FID:/).textContent).not.toBe(before);
  });
});
