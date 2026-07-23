import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "../../i18n/LanguageContext";
import { SYNTH_PRESETS } from "./presets";
import { FeatureSpacePlot } from "./FeatureSpacePlot";

describe("FeatureSpacePlot", () => {
  it("renders reference circles, A squares, and B diamonds as a read-only visual", () => {
    const { container } = render(
      <LanguageProvider initialLang="en">
        <FeatureSpacePlot state={SYNTH_PRESETS[0].state} />
      </LanguageProvider>,
    );
    expect(screen.getByRole("img", { name: /feature space/i })).toBeInTheDocument();
    expect(container.querySelectorAll("rect").length).toBeGreaterThan(1);
    expect(container.querySelectorAll("path").length).toBeGreaterThan(0);
    expect(container.querySelectorAll("circle").length).toBeGreaterThan(0);
  });

  it("supports pointer and keyboard point placement", () => {
    const onAddPoint = vi.fn();
    render(
      <LanguageProvider initialLang="en">
        <FeatureSpacePlot state={SYNTH_PRESETS[0].state} activeLayer="A" onAddPoint={onAddPoint} />
      </LanguageProvider>,
    );
    const plot = screen.getByRole("img", { name: /feature space/i });
    vi.spyOn(plot, "getBoundingClientRect").mockReturnValue({
      left: 0, top: 0, right: 320, bottom: 260, width: 320, height: 260, x: 0, y: 0, toJSON: () => ({}),
    } as DOMRect);
    fireEvent.pointerDown(plot, { clientX: 160, clientY: 130 });
    expect(onAddPoint).toHaveBeenCalledWith("A", [0.5, 0.5]);
    fireEvent.keyDown(plot, { key: "ArrowRight" });
    fireEvent.keyDown(plot, { key: "Enter" });
    expect(onAddPoint).toHaveBeenLastCalledWith("A", [0.54, 0.5]);
  });
});
