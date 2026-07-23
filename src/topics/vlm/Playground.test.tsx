import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "../../i18n/LanguageContext";
import Playground from "./Playground";

function renderPlayground() {
  return render(
    <LanguageProvider initialLang="en">
      <Playground />
    </LanguageProvider>,
  );
}

describe("VLM Playground", () => {
  it("boots empty and gates metrics", () => {
    renderPlayground();
    expect(screen.getByText(/STEP 1\/3/)).toBeInTheDocument();
    expect(screen.queryByText("Recall@1")).not.toBeInTheDocument();
  });

  it("starts the guided flow with keyboard-only activation", async () => {
    const user = userEvent.setup();
    renderPlayground();

    const query = screen.getByRole("button", { name: /Right lower-lobe opacity/i });
    query.focus();
    await user.keyboard("{Enter}");

    expect(screen.getByText(/STEP 2\/3/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Prediction A ranking" })).toBeInTheDocument();
  });

  it("loads a preset, updates ranking by keyboard-accessible buttons, and detaches highlight", async () => {
    const user = userEvent.setup();
    renderPlayground();

    await user.click(screen.getByText(/Load an example/i));
    await user.click(screen.getByRole("button", { name: /First hit vs coverage/i }));
    expect(screen.getByText("Recall@1")).toBeInTheDocument();
    expect(screen.getByText("nDCG@3")).toBeInTheDocument();

    const preset = screen.getByRole("button", { name: /First hit vs coverage/i });
    expect(preset).toHaveAttribute("aria-pressed", "true");
    const moveDown = screen.getAllByRole("button", { name: /Move down/i })[0] as HTMLElement;
    moveDown.focus();
    await user.keyboard("{Enter}");
    expect(preset).not.toHaveAttribute("aria-pressed", "true");
  });

  it("reset returns to the empty query step", async () => {
    const user = userEvent.setup();
    renderPlayground();
    await user.click(screen.getByText(/Load an example/i));
    await user.click(screen.getByRole("button", { name: /Similarity vs assertion/i }));
    await user.click(screen.getByRole("button", { name: /Reset to empty/i }));
    expect(screen.getByText(/STEP 1\/3/)).toBeInTheDocument();
    expect(screen.queryByText("Recall@1")).not.toBeInTheDocument();
  });
});
