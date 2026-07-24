# Agent Markdown Wiki Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Generate one bilingual `wiki.md` that agents can fetch and search without JavaScript, plus a sparse Wikipedia-style `wiki.html` mirror linked from the dashboard.

**Architecture:** Existing topic Learn/scenario objects remain the only authored prose. A pure TypeScript module builds stable bilingual Wiki records and renders deterministic Markdown and HTML; a Node script loads the registry through installed Vite and writes both files under `public/`. The React app only adds a native link to `wiki.html`.

**Tech Stack:** TypeScript 6 strict mode, React 19, Vite 8, Node.js standard library, Vitest 4

## Global Constraints

- Canonical agent endpoint is `/metric-dashboard/wiki.md`.
- Human mirror is `/metric-dashboard/wiki.html`.
- No React Wiki view, JSON endpoint, client-side search, CMS, database, router, or new dependency.
- Wiki prose must be derived from `Topic.learn`, `Topic.learnKo`, `Topic.scenarios`, and `Topic.scenariosKo`.
- Korean and English content must exist in the same Markdown document.
- Never render an absolute metric/prediction grade verdict.
- Stable IDs are `topic-{topic.id}`, `metric-{topic.id}-{section.id}`, and `scenario-{topic.id}-{scenario.id}`.
- Generated files are deterministic and guarded against content drift.
- Existing `.gitignore`, `.serena`, `.agents`, `.codex`, and `.omo` changes are out of scope.

---

### Task 1: Pure Wiki document and renderers

**Files:**
- Create: `src/wiki/wiki.ts`
- Create: `src/wiki/wiki.test.ts`

**Interfaces:**
- Consumes: `readonly Topic[]`.
- Produces:

```ts
export interface WikiDocument;
export function buildWikiDocument(topics: readonly Topic[]): WikiDocument;
export function renderWikiMarkdown(document: WikiDocument): string;
export function renderWikiHtml(document: WikiDocument): string;
```

- [ ] **Step 1: Write failing tests**

Tests must assert:

```ts
const document = buildWikiDocument(TOPICS);
const markdown = renderWikiMarkdown(document);
const html = renderWikiHtml(document);

expect(document.topics.map((topic) => topic.id)).toEqual([
  "classification",
  "regression",
  "segmentation",
  "detection",
  "report-generation",
]);
expect(markdown).toContain("metric-segmentation-hd95");
expect(markdown).toContain("95th-percentile Hausdorff");
expect(markdown).toContain("경계");
expect(markdown).toContain("scenario-");
expect(new Set(document.allStableIds).size).toBe(document.allStableIds.length);
expect(html).toContain('rel="alternate" type="text/markdown" href="./wiki.md"');
expect(html).toContain('id="metric-segmentation-hd95"');
expect(html).not.toContain("<script");
```

- [ ] **Step 2: Run the test and confirm missing-module failure**

```bash
npx vitest run src/wiki/wiki.test.ts
```

Expected: FAIL because `src/wiki/wiki.ts` does not exist.

- [ ] **Step 3: Implement the smallest complete document model**

Use these exact records:

```ts
interface LocalizedMetric {
  title: string;
  meaning: string;
  features: string[];
  caveats: string[];
  complements?: string;
}

interface WikiMetric {
  id: string;
  stableId: string;
  formula?: string;
  aliases: string[];
  ko: LocalizedMetric;
  en: LocalizedMetric;
}

interface WikiScenario {
  id: string;
  stableId: string;
  ko: ScenarioCopy;
  en: ScenarioCopy;
}

interface WikiTopic {
  id: string;
  stableId: string;
  koTitle: string;
  enTitle: string;
  koIntro: string;
  enIntro: string;
  metrics: WikiMetric[];
  scenarios: WikiScenario[];
}
```

Fallback rule: when one locale is missing, reuse the available locale. Omit coming-soon topics.

- [ ] **Step 4: Implement deterministic Markdown**

The renderer must emit:

```markdown
---
title: Metric Dashboard Wiki
description: Bilingual medical-imaging and ML evaluation metric reference for humans and agents
schema_version: 1
canonical_url: https://snubilab.github.io/metric-dashboard/wiki.md
---
```

Then Agent usage, topic index, topic intros, every metric in both languages, formula fences, complementarity, and every scenario. Escape table pipes and never include runtime state geometry.

- [ ] **Step 5: Implement the HTML mirror**

Generate a complete HTML document with:

```html
<link rel="alternate" type="text/markdown" href="./wiki.md">
```

Use semantic `header`, `nav`, `main`, `article`, `aside`, heading hierarchy, stable IDs, raw Markdown link, Wikipedia-style CSS, and no script tags.

- [ ] **Step 6: Run focused checks**

```bash
npx vitest run src/wiki/wiki.test.ts
npx eslint src/wiki/wiki.ts src/wiki/wiki.test.ts
npx tsc -b
```

Expected: all exit 0.

---

### Task 2: Deterministic public-file generator

**Files:**
- Create: `scripts/generate-wiki.mjs`
- Create: `src/wiki/wiki.generated.test.ts`
- Generate: `public/wiki.md`
- Generate: `public/wiki.html`
- Modify: `package.json`

**Interfaces:**
- Consumes: `TOPICS`, `buildWikiDocument`, `renderWikiMarkdown`, `renderWikiHtml`.
- Produces: UTF-8 files ending in one newline.

- [ ] **Step 1: Write the failing parity test**

```ts
const document = buildWikiDocument(TOPICS);
expect(readFileSync("public/wiki.md", "utf8")).toBe(renderWikiMarkdown(document));
expect(readFileSync("public/wiki.html", "utf8")).toBe(renderWikiHtml(document));
```

- [ ] **Step 2: Confirm missing generated files**

```bash
npx vitest run src/wiki/wiki.generated.test.ts
```

Expected: FAIL with `ENOENT`.

- [ ] **Step 3: Implement generator**

`scripts/generate-wiki.mjs` must:

```js
const server = await createServer({
  appType: "custom",
  logLevel: "error",
  server: { middlewareMode: true },
});
```

Load `/src/app/topicRegistry.ts` and `/src/wiki/wiki.ts` with `ssrLoadModule`, write both public files with `node:fs/promises`, and close the Vite server in `finally`.

- [ ] **Step 4: Add scripts**

`package.json`:

```json
{
  "build": "npm run wiki:generate && tsc -b && vite build",
  "wiki:generate": "node scripts/generate-wiki.mjs"
}
```

- [ ] **Step 5: Generate and verify**

```bash
npm run wiki:generate
npx vitest run src/wiki/wiki.generated.test.ts
```

Expected: PASS and both public files exist.

---

### Task 3: Link Wiki from the dashboard

**Files:**
- Modify: `src/app/Sidebar.tsx`
- Modify: `src/app/Sidebar.test.tsx`
- Modify: `src/i18n/messages.ts`

**Interfaces:**
- Produces: a native anchor with `href={`${import.meta.env.BASE_URL}wiki.html`}`.

- [ ] **Step 1: Add failing link test**

```tsx
expect(screen.getByRole("link", { name: "Wiki" })).toHaveAttribute(
  "href",
  "/wiki.html",
);
```

- [ ] **Step 2: Run focused test**

```bash
npx vitest run src/app/Sidebar.test.tsx
```

Expected: FAIL because the Wiki link is absent.

- [ ] **Step 3: Add localized label and native link**

Add `"wiki.nav": "Wiki"` to both dictionaries. Place the link directly below the brand, reuse existing topic-item visual language, and do not add React navigation state.

- [ ] **Step 4: Run checks**

```bash
npx vitest run src/app/Sidebar.test.tsx src/App.test.tsx
npx eslint src/app/Sidebar.tsx src/app/Sidebar.test.tsx src/i18n/messages.ts
```

Expected: all exit 0.

---

### Task 4: Documentation and complete verification

**Files:**
- Modify: `README.md`
- Verify: `dist/wiki.md`
- Verify: `dist/wiki.html`

- [ ] **Step 1: Document endpoints**

Add:

```markdown
## Agent Wiki

- Raw Markdown: <https://snubilab.github.io/metric-dashboard/wiki.md>
- Human mirror: <https://snubilab.github.io/metric-dashboard/wiki.html>

Both files are generated from the bilingual topic registry with
`npm run wiki:generate`. Do not edit `public/wiki.md` or `public/wiki.html`
directly.
```

- [ ] **Step 2: Run full verification**

```bash
npm run test
npm run lint
npm run build
cmp public/wiki.md dist/wiki.md
cmp public/wiki.html dist/wiki.html
```

Expected: 700+ tests pass, lint/build exit 0, and both `cmp` commands exit 0.

- [ ] **Step 3: Serve production build and inspect**

```bash
npm run preview -- --host 127.0.0.1
```

Verify:

```bash
curl -fsSI http://127.0.0.1:4173/wiki.md
curl -fsS http://127.0.0.1:4173/wiki.md | rg "metric-segmentation-hd95"
```

Expected: HTTP 200, Markdown content type, and the Stable ID is found. Vite
preview serves `dist/` at `/`; GitHub Pages mounts that same directory at
`/metric-dashboard/`.

- [ ] **Step 4: Visual/accessibility check**

Open `wiki.html` at 1440px and 390px. Confirm heading hierarchy, keyboard links, no horizontal overflow, readable source link, and no console errors.

---

## Acceptance Criteria

- One GET to `wiki.md` returns all bilingual available-topic knowledge without JavaScript.
- Stable IDs are unique and deterministic.
- Markdown contains formulas, caveats, complements, scenarios, references, and aliases.
- HTML mirror is sparse, semantic, responsive, and generated from the same model.
- Sidebar links to the static Wiki with the correct Vite base path.
- No new dependency or interactive Wiki subsystem exists.
- Full test, lint, build, artifact parity, HTTP, and visual checks pass.
