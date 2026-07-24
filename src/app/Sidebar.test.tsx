import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { ReactElement } from "react";
import type { Topic } from "../types/topic";
import { Sidebar } from "./Sidebar";
import { LanguageProvider } from "../i18n/LanguageContext";

const topics: Topic[] = [
  { id: "segmentation", group: "discriminative", title: "Image Segmentation", status: "available" },
  { id: "classification", group: "discriminative", title: "Image Classification", status: "coming-soon" },
  { id: "synthesis", group: "generative", title: "Image Synthesis", status: "coming-soon" },
  { id: "report-generation", group: "language", title: "LLM — Report Generation", status: "available" },
  { id: "vlm", group: "language", title: "VLM", status: "coming-soon" },
  { id: "risk-prediction", group: "clinical", title: "Risk Prediction", status: "coming-soon" },
  { id: "reader-study", group: "clinical", title: "Reader Study", status: "coming-soon" },
];

/** Render a node in a deterministic English language context. */
function renderEn(node: ReactElement) {
  return render(<LanguageProvider initialLang="en">{node}</LanguageProvider>);
}

describe("Sidebar", () => {
  it("links to the static Wiki", () => {
    renderEn(<Sidebar topics={topics} activeId="segmentation" onSelect={() => {}} />);

    expect(screen.getByRole("link", { name: "Wiki" })).toHaveAttribute(
      "href",
      "/wiki.html",
    );
  });

  it("renders group headers and topic titles", () => {
    renderEn(<Sidebar topics={topics} activeId="segmentation" onSelect={() => {}} />);

    expect(screen.getByText("Discriminative")).toBeInTheDocument();
    expect(screen.getByText("Generative")).toBeInTheDocument();
    expect(screen.getByText("Image Segmentation")).toBeInTheDocument();
    expect(screen.getByText("Image Classification")).toBeInTheDocument();
    expect(screen.getByText("Image Synthesis")).toBeInTheDocument();
  });

  it("shows an icon for every group and topic", () => {
    const { container } = renderEn(
      <Sidebar topics={topics} activeId="segmentation" onSelect={() => {}} />,
    );

    expect(container.querySelectorAll("section > h2 svg")).toHaveLength(4);
    for (const name of [
      "Image Segmentation",
      "Image Classification",
      "Image Synthesis",
      "LLM — Report Generation",
      "VLM Image–Text Alignment",
      "Risk Prediction",
      "Reader Study",
    ]) {
      expect(screen.getByText(name).closest("button")?.querySelector("svg")).not.toBeNull();
    }
  });

  it("disables coming-soon topics", () => {
    renderEn(<Sidebar topics={topics} activeId="segmentation" onSelect={() => {}} />);

    const comingSoon = screen.getByRole("button", { name: /Image Classification/ });
    expect(comingSoon).toBeDisabled();
  });

  it("calls onSelect with the id when an available topic is clicked", async () => {
    const onSelect = vi.fn();
    renderEn(<Sidebar topics={topics} activeId="classification" onSelect={onSelect} />);

    await userEvent.click(screen.getByRole("button", { name: /Image Segmentation/ }));

    expect(onSelect).toHaveBeenCalledWith("segmentation");
  });

  it("exposes a mobile topic-menu toggle with expanded state", async () => {
    const { container } = renderEn(
      <Sidebar topics={topics} activeId="segmentation" onSelect={() => {}} />,
    );
    const toggle = container.querySelector<HTMLButtonElement>(".sidebar-menu-toggle");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle as HTMLButtonElement);
    expect(container.querySelector(".sidebar-menu-toggle"))
      .toHaveAttribute("aria-label", "Close topic menu");
    expect(container.querySelector(".sidebar-menu-toggle"))
      .toHaveAttribute("aria-expanded", "true");
  });
});
