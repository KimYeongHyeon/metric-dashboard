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
    expect(container.querySelector("clipPath")).toBeInTheDocument();
    expect(container.querySelectorAll('[data-role="support-region"]').length).toBeGreaterThan(0);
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

  it("maps rendered plot padding to feature-space bounds and ignores the frame", () => {
    const onAddPoint = vi.fn();
    render(
      <LanguageProvider initialLang="en">
        <FeatureSpacePlot state={SYNTH_PRESETS[0].state} activeLayer="B" onAddPoint={onAddPoint} />
      </LanguageProvider>,
    );
    const plot = screen.getByRole("img", { name: /feature space/i });
    const rectSpy = vi.spyOn(plot, "getBoundingClientRect").mockReturnValue({
      left: 0, top: 0, right: 320, bottom: 260, width: 320, height: 260, x: 0, y: 0, toJSON: () => ({}),
    } as DOMRect);
    fireEvent.pointerDown(plot, { clientX: 28, clientY: 236 });
    expect(onAddPoint).toHaveBeenLastCalledWith("B", [0, 0]);
    fireEvent.pointerDown(plot, { clientX: 292, clientY: 24 });
    expect(onAddPoint).toHaveBeenLastCalledWith("B", [1, 1]);
    fireEvent.pointerDown(plot, { clientX: 10, clientY: 130 });
    expect(onAddPoint).toHaveBeenCalledTimes(2);
    rectSpy.mockReturnValue({
      left: 0, top: 0, right: 320, bottom: 320, width: 320, height: 320, x: 0, y: 0, toJSON: () => ({}),
    } as DOMRect);
    fireEvent.pointerDown(plot, { clientX: 28, clientY: 266 });
    expect(onAddPoint).toHaveBeenLastCalledWith("B", [0, 0]);
    fireEvent.pointerDown(plot, { clientX: 160, clientY: 10 });
    expect(onAddPoint).toHaveBeenCalledTimes(3);
  });
});
