# AGENTS.md

This is Michael’s personal website. Write in his voice and keep the site easy to read.

## Find the right page

Read only the guide for the page you’re working on. If a change spans pages, read the guides for the affected pages. A homepage card and the article it links to can be edited independently.

| Page or files | Guidance |
| --- | --- |
| `index.html`, `assets/homepage/homepage.js` and project cards | [Homepage](docs/pages/homepage.md) |
| `verso.html`, `thinking-orbs.html`, `blockbook.html` and `assets/ios-projects/ios-projects.css` | [iOS projects](docs/pages/ios-projects.md) |
| `language-model.html`, `assets/language-model/language-model.css`, `assets/language-model/language-model.js` | [How a language model works](docs/pages/language-model.md) |
| `llm-benchmarking.html` | [Can local AI do real work?](docs/pages/llm-benchmarking.md) |
| `po-workflow.html` | [How I use AI as a product owner](docs/pages/po-workflow.md) |
| `team-leader-approach.html` | [From orchestrator to team leader](docs/pages/team-leader-approach.md) |
| `brand/index.html`, `brand/index.html.md`, fonts and artwork | [Danko Digital and the brand page](docs/pages/brand.md) |

For layout and shared components, consult [DESIGN.md](DESIGN.md). For brand decisions, the [current brand page](brand/index.html) and [its Markdown companion](brand/index.html.md) take precedence over older guidance in `DESIGN.md`.

Keep root HTML pages at their existing URLs. Group each page’s styles, scripts and artwork under `assets/` by page or project. Use `assets/shared/` for site-wide styles and behavior.

Keep page-specific decisions in the matching guide. When a new page gets its own guide, link it here.

## Copy and tone

- Write like Michael explaining something he’s worked on to someone hearing about it for the first time. Use plain English, state his point of view directly and keep qualifications that affect the claim.
- Keep the tone conversational and precise. Even a detailed article should be approachable. Avoid corporate, academic or promotional language unless the brief calls for a formal treatment.
- Prefer concrete examples to vague claims that something is “meaningful,” “robust” or “substantial.” Keep conclusions proportional to the evidence.
- Vary sentence rhythm. Keep related thoughts together and use short sentences when the pause helps. Avoid repeating the same structure across paragraphs.
- Cut filler, repeated explanations and phrases like “for a reader,” “That is where…” or “That matters because…” when the sentence can make the point directly.

## Editing and review

- Give background once, where it helps. Introduce an unfamiliar term when the explanation first needs it. Check earlier and later references when moving a definition or example.
- Explain what a dense table shows before presenting it. Use labels a nonexpert can understand and explain units or shorthand beside the table.
- Check technical claims and benchmark numbers against their sources before changing them. Keep setup and caveats in the method, interpretation with the findings and a clear answer to the opening question in the conclusion.
- When asked to edit, make the improvements directly. Preserve the existing design unless a redesign is requested. Keep substantial sections unless there’s a clear reason to remove them.
- Preserve how people reach each page. Adding a guide here doesn’t add the page to the homepage. When editing shared styles or scripts, check the affected pages and their navigation.
