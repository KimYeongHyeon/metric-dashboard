import { writeFile } from "node:fs/promises";
import { createServer } from "vite";

const server = await createServer({
  appType: "custom",
  logLevel: "error",
  server: { middlewareMode: true },
});

try {
  const { TOPICS } = await server.ssrLoadModule("/src/app/topicRegistry.ts");
  const {
    buildWikiDocument,
    renderWikiHtml,
    renderWikiMarkdown,
  } = await server.ssrLoadModule("/src/wiki/wiki.ts");
  const document = buildWikiDocument(TOPICS);
  const publicDirectory = new URL("../public/", import.meta.url);
  await Promise.all([
    writeFile(
      new URL("wiki.md", publicDirectory),
      renderWikiMarkdown(document),
      "utf8",
    ),
    writeFile(
      new URL("wiki.html", publicDirectory),
      renderWikiHtml(document),
      "utf8",
    ),
  ]);
} finally {
  await server.close();
}
