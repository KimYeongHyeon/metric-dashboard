/// <reference types="node" />

import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { TOPICS } from "../app/topicRegistry";
import {
  buildWikiDocument,
  renderWikiHtml,
  renderWikiMarkdown,
} from "./wiki";

describe("generated Wiki files", () => {
  it("match the current topic registry byte for byte", () => {
    const document = buildWikiDocument(TOPICS);
    expect(readFileSync("public/wiki.md", "utf8")).toBe(
      renderWikiMarkdown(document),
    );
    expect(readFileSync("public/wiki.html", "utf8")).toBe(
      renderWikiHtml(document),
    );
  });
});
