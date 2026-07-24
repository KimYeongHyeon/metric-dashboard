import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "../../i18n/LanguageContext";
import ReaderStudyPlayground from "./Playground";
import { READER_STUDY_PRESETS } from "./presets";

function renderPlayground() {
  return render(
    <LanguageProvider initialLang="en"><ReaderStudyPlayground /></LanguageProvider>,
  );
}

describe("ReaderStudyPlayground", () => {
  it("boots empty and unlocks live metrics after four observations", async () => {
    const user = userEvent.setup();
    renderPlayground();
    expect(screen.getByText(/STEP 1\/3/)).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
    const add = screen.getByRole("button", { name: "Add observation" });
    for (let index = 0; index < 4; index += 1) await user.click(add);
    expect(screen.getByText(/COMPARE/)).toBeInTheDocument();
    expect(screen.getAllByRole("table")).toHaveLength(2);
    expect(screen.getByText("Mean reading time")).toBeInTheDocument();
  });

  it("offers several presets and detaches the active preset after editing", async () => {
    const user = userEvent.setup();
    renderPlayground();
    await user.click(screen.getByText("Load an example"));
    const group = screen.getByRole("group", { name: "Reader Test presets" });
    expect(within(group).getAllByRole("button")).toHaveLength(4);
    const preset = within(group).getByText(READER_STUDY_PRESETS[0].label).closest("button");
    expect(preset).not.toBeNull();
    await user.click(preset!);
    expect(preset).toHaveAttribute("aria-pressed", "true");
    await user.click(screen.getAllByRole("button", { name: /Toggle decision/ })[0]!);
    expect(preset).toHaveAttribute("aria-pressed", "false");
  });
});
