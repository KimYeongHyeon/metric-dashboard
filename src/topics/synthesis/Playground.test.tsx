import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "../../i18n/LanguageContext";
import SynthesisPlayground from "./Playground";
import { SYNTH_PRESETS } from "./presets";

function renderPlayground() {
  return render(
    <LanguageProvider initialLang="en"><SynthesisPlayground /></LanguageProvider>,
  );
}

function plot() {
  const svg = screen.getByRole("img", { name: /feature space/i });
  vi.spyOn(svg, "getBoundingClientRect").mockReturnValue({
    left: 0, top: 0, right: 320, bottom: 260, width: 320, height: 260, x: 0, y: 0, toJSON: () => ({}),
  } as DOMRect);
  return svg;
}

function addPoint(x: number, y: number) {
  fireEvent.pointerDown(plot(), { clientX: x, clientY: y });
}

describe("SynthesisPlayground", () => {
  it("boots empty and gates metrics behind the three-step flow", () => {
    renderPlayground();
    expect(screen.getByText("Step 1 of 3")).toBeInTheDocument();
    expect(screen.getByText(/Add at least two reference/)).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });

  it("supports from-scratch pointer input and unlocks live metrics after six points", () => {
    renderPlayground();
    addPoint(80, 200);
    addPoint(230, 65);
    expect(screen.getByText("Step 2 of 3")).toBeInTheDocument();
    addPoint(85, 195);
    addPoint(220, 70);
    expect(screen.getByText("Step 3 of 3")).toBeInTheDocument();
    addPoint(90, 190);
    addPoint(210, 75);
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByText("Generative Precision")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "2" })).toBeDisabled();
  });

  it("offers four varied presets and detaches after editing", async () => {
    const user = userEvent.setup();
    renderPlayground();
    const group = screen.getByRole("group", { name: "Synthesis presets" });
    expect(within(group).getAllByRole("button")).toHaveLength(4);
    await user.click(within(group).getByRole("button", { name: SYNTH_PRESETS[0].label }));
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "2" })).toBeEnabled();
    expect(within(group).getByRole("button", { name: SYNTH_PRESETS[0].label })).toHaveAttribute("aria-pressed", "true");
    addPoint(160, 130);
    expect(within(group).getByRole("button", { name: SYNTH_PRESETS[0].label })).toHaveAttribute("aria-pressed", "false");
  });

  it("supports keyboard placement, reset, undo, and thesis-safe copy", async () => {
    const user = userEvent.setup();
    const { container } = renderPlayground();
    const svg = plot();
    svg.focus();
    fireEvent.keyDown(svg, { key: "Enter" });
    fireEvent.keyDown(svg, { key: "ArrowRight" });
    fireEvent.keyDown(svg, { key: "Enter" });
    expect(screen.getByText("Step 2 of 3")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Reset to empty" }));
    expect(screen.getByText("Step 1 of 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Undo" })).toBeEnabled();
    expect(container.textContent).not.toMatch(/좋음|나쁨|우수|열등|\bgood\b|\bbad\b/i);
  });
});
