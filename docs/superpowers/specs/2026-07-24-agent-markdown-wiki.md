# Agent Markdown Wiki Specification

## 1. 목적

Metric Dashboard의 모든 공개 Learn 콘텐츠와 시나리오 설명을 agent가 URL 하나로 가져와 검색·인용할 수 있는 정적 Markdown 문서로 제공한다.

Canonical endpoint:

```text
https://snubilab.github.io/metric-dashboard/wiki.md
```

사람이 구조를 확인할 수 있도록 같은 원본에서 생성한 최소 HTML 미러를 제공한다.

```text
https://snubilab.github.io/metric-dashboard/wiki.html
```

## 2. 핵심 사용자 흐름

### Agent

1. 사용자가 agent에게 `wiki.md` URL을 준다.
2. agent는 JavaScript 실행 없이 HTTP GET 한 번으로 전체 문서를 읽는다.
3. metric 이름, 약어, 한국어·영어 제목, task, formula, caveat, complement, clinical scenario를 본문 검색한다.
4. 답변에 `Stable ID`와 관련 heading을 함께 인용한다.

### 사람

1. 대시보드 사이드바에서 `Wiki` 링크를 연다.
2. Wikipedia식 목차와 긴 문서 레이아웃으로 내용을 훑는다.
3. 원문이 필요하면 상단의 `Raw Markdown` 링크를 연다.

## 3. 범위

포함:

- `status === "available"`인 모든 topic
- topic의 한국어·영어 intro
- 모든 metric section의 제목, 수식, meaning, features, caveats, complements
- topic complementarity의 pair와 benchmark
- 모든 scenario의 제목, clinical context, teaching point, reference
- 고유하고 결정적인 Stable ID와 anchor
- Markdown과 HTML의 빌드 시 자동 생성
- 대시보드 Sidebar의 Wiki 링크

제외:

- React 내부 Wiki view
- client-side 검색 UI
- JSON endpoint
- CMS, 데이터베이스, 검색 서비스
- fuzzy search, ranking, typo correction
- Playground state와 canvas geometry 직렬화

## 4. 단일 원본

Wiki prose를 별도로 작성하지 않는다. 아래 기존 객체만 authored source로 사용한다.

```text
Topic.learn
Topic.learnKo
Topic.scenarios
Topic.scenariosKo
```

Wiki generator가 이 객체들을 bilingual 문서 모델로 변환한 뒤 Markdown과 HTML을 생성한다. `public/wiki.md`와 `public/wiki.html`은 생성물이며 직접 편집하지 않는다.

## 5. Stable ID 규칙

Topic:

```text
topic-{topic.id}
```

Metric:

```text
metric-{topic.id}-{section.id}
```

Scenario:

```text
scenario-{topic.id}-{scenario.id}
```

예:

```text
topic-segmentation
metric-segmentation-hd95
scenario-segmentation-stray-fp
```

Stable ID는 Markdown anchor와 HTML `id`에 동일하게 사용한다.

## 6. Markdown 구조

문서는 다음 순서를 유지한다.

```markdown
---
title: Metric Dashboard Wiki
description: ...
schema_version: 1
canonical_url: https://snubilab.github.io/metric-dashboard/wiki.md
---

# Metric Dashboard Wiki

## Agent usage
## Topic index

# {Korean topic title} / {English topic title}
<a id="topic-{topic.id}"></a>

## {Korean metric title}
<a id="metric-{topic.id}-{section.id}"></a>

Stable ID: ...
Aliases: ...
Task: ...

### 한국어
### English
### Formula

## Clinical scenarios
```

Aliases는 별도 수동 corpus 없이 아래 문자열을 합쳐 생성한다.

- section id
- English title
- Korean title
- 괄호 안 약어

## 7. HTML 미러

- JavaScript 없이 동작한다.
- white paper background, serif article headings, blue links, thin separators를 사용한다.
- 좌측 sticky 목차, 중앙 article, 우측 document metadata 구조다.
- 760px 이하에서는 좌우 rail을 제거하고 단일 article column으로 표시한다.
- 카드, gradient, badge, dashboard chart, animation을 사용하지 않는다.
- `<link rel="alternate" type="text/markdown" href="./wiki.md">`를 제공한다.
- 상단에 `GET /metric-dashboard/wiki.md`와 `Raw Markdown` 링크를 표시한다.

## 8. 생성 및 배포

```text
npm run wiki:generate
```

Node script는 설치된 Vite의 `ssrLoadModule`로 `TOPICS`와 generator를 로드한다. 새 dependency는 추가하지 않는다.

```text
npm run build
  └─ npm run wiki:generate
  └─ tsc -b
  └─ vite build
```

Vite는 `public/wiki.md`와 `public/wiki.html`을 `dist/` root로 복사한다.

## 9. 테스트 계약

- available topic이 모두 문서에 포함된다.
- metric/scenario Stable ID가 전체 문서에서 고유하다.
- 한국어와 영어 제목이 모두 포함된다.
- formula, features, caveats, complements, clinical fields, references가 포함된다.
- generated public files가 현재 source와 byte-for-byte 일치한다.
- HTML에는 Markdown alternate link, 목차, heading hierarchy가 존재한다.
- Sidebar Wiki link는 production base path를 사용한다.
- thesis-guard와 기존 전체 테스트를 변경하지 않고 통과한다.

## 10. 완료 기준

- `/wiki.md`가 JavaScript 없이 text/markdown으로 읽힌다.
- `/wiki.html`이 Wikipedia식 최소 문서로 렌더링된다.
- agent가 `HD95`, `경계 거리`, `AP75`, `RadGraph` 같은 문자열로 관련 문맥을 찾을 수 있다.
- 대시보드에서 Wiki로 이동할 수 있다.
- `npm run test`, `npm run lint`, `npm run build`가 성공한다.
- `dist/wiki.md`와 `dist/wiki.html`이 생성된다.
