---
version: alpha
name: Michael W. Danko Personal Site
description: Soft blue, approachable product-site design for clear thinking, practical building, and calm technical storytelling.
colors:
  primary: "#142033"
  background: "#F5F5F6"
  background-deep: "#E3EDFF"
  paper: "#F8FBFF"
  surface: "#FFFFFF"
  surface-alpha: "#FFFFFF"
  surface-soft: "#E2EDFF"
  surface-card: "#F6FBFF"
  text: "#142033"
  text-strong: "#091B34"
  text-muted: "#4C6077"
  text-body: "#33445A"
  border: "#C9D8EF"
  border-card: "#B8CDF4"
  brand: "#286DB4"
  brand-dark: "#1F5C99"
  brand-hover: "#1F5C99"
  accent: "#55C4FA"
  pop: "#214EDA"
  inverse: "#F5F5F6"
  code-background: "#091B34"
typography:
  display-xl:
    fontFamily: Danko Digital
    fontSize: 4.25rem
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  display-lg:
    fontFamily: Danko Digital
    fontSize: 2.4rem
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  heading-md:
    fontFamily: Arial
    fontSize: 1.02rem
    fontWeight: 700
    lineHeight: 1.3
  body-lg:
    fontFamily: Arial
    fontSize: 1.24rem
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Arial
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Arial
    fontSize: 0.92rem
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: Arial
    fontSize: 0.76rem
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.14em"
  button:
    fontFamily: Arial
    fontSize: 0.94rem
    fontWeight: 700
    lineHeight: 1.2
  mono:
    fontFamily: SFMono-Regular
    fontSize: 0.88rem
    fontWeight: 400
    lineHeight: 1.65
rounded:
  sm: 12px
  md: 14px
  lg: 16px
  xl: 18px
  panel: 24px
  hero: 26px
  pill: 999px
spacing:
  xs: 0.35rem
  sm: 0.6rem
  md: 0.9rem
  lg: 1.2rem
  xl: 1.4rem
  2xl: 2.2rem
  3xl: 2.8rem
  page-x: 2.2rem
  page-y: 3.7rem
components:
  page-background:
    backgroundColor: "{colors.background}"
    textColor: "{colors.primary}"
  hero-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.text}"
    rounded: "{rounded.hero}"
    padding: 2.8rem
  section-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.panel}"
    padding: 2.2rem
  feature-card:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.text-body}"
    rounded: "{rounded.lg}"
    padding: 1rem
  callout:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.text-body}"
    rounded: "{rounded.lg}"
    padding: 1rem
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.surface}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 0.62rem
  button-primary-hover:
    backgroundColor: "{colors.brand-hover}"
    textColor: "{colors.surface}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 0.62rem
  button-secondary:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.brand-dark}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 0.62rem
  code-block:
    backgroundColor: "{colors.code-background}"
    textColor: "{colors.inverse}"
    typography: "{typography.mono}"
    rounded: "{rounded.md}"
    padding: 1.05rem
---

## Overview

The [Danko Digital project](brand/index.html) brings the colors, lettering and artwork together. Its card is the only homepage link to the project. The [print version](output/pdf/mwd.pdf) fits on one sheet. Use [identity.css](brand/identity.css) for the shared fonts and six core colors. The additional surface and component tokens above are for layouts and related products such as the Hermes dashboard.

Agents can find the [plain Markdown version](brand/index.html.md) through [llms.txt](llms.txt) or the page’s alternate link. Keep the Markdown in sync with the page when colors, fonts or artwork change. Include both text files in [the ZIP](output/MWD.zip).

## Wordmark and artwork

Use the [MWD. SVG](images/mwd-wordmark.svg) at its original proportions. Keep the curved period next to the D.

- The [profile banner](images/mwd-profile-banner.png) leaves the lower left clear of lettering for a profile photo.
- The [link preview](images/mwd-link-preview.png) centers the reversed mark and name so they stay visible in a square crop. Use its absolute URL for Open Graph and Twitter cards.

The mesh comes from Local Models. The peaks are decorative and don’t represent research results. [The renderer](brand/source/artwork.cjs) draws both PNGs from the SVG, display font and landscape coordinates using Node and Playwright’s Chromium.

## Colors

Use Ink and Period Blue from the original wordmark on light backgrounds. Cobalt comes from the Local Models mesh. Pearl, Navy and Sky come from Cove Mail.

| Color | Hex | Use |
| --- | --- | --- |
| Ink | `#142033` | Text and initials |
| Period Blue | `#286DB4` | Period, links and primary actions |
| Cobalt | `#214EDA` | Mesh lines and points |
| Sky | `#55C4FA` | Period and other highlights on Navy |
| Pearl | `#F5F5F6` | Page background and reversed lettering |
| Navy | `#091B34` | Dark artwork and code panels |

## Typography

Use Arial for paragraphs, smaller headings, navigation and buttons. Fall back to Helvetica and the system sans serif. Keep a system monospace face for code, technical labels and metadata.

Use Danko Digital Normal (400) for page titles, the homepage work heading and the Danko Digital card. The font samples show only Light (300), Normal (400) and Heavy (800).

[The font download](fonts/danko-digital.zip) includes seven weights and a variable version covering 200–800. It includes desktop TTFs, web WOFF2s, standalone CSS, [setup instructions](fonts/README.txt) and the [SIL Open Font License](fonts/OFL.txt). The [build script](brand/source/build_type.py) adapts Manrope with custom lettering drawn from the wordmark. Only the three site weights are saved outside the ZIP.

For long-form pages, keep body copy around 860px maximum width. For dashboards, use the same type language but allow denser secondary text in cards, tables, and logs.

## Layout

The site uses a modular card layout on a soft blue ambient page background.

Core layout rules:

- Use a centered page container with generous side margins.
- Keep major sections as large rounded panels.
- Use nested cards for groups of related ideas, projects, or dashboard widgets.
- Prefer grid layouts for related cards, then stack them on smaller screens.
- Keep content airy by default. Do not crowd panels just to fit more information above the fold.
- Use horizontal scrolling for dense technical tables on mobile instead of forcing awkward stacked cards.

Recommended dashboard adaptation:

- Treat the dashboard as a set of calm operational panels.
- Use a top-level overview row for active agent status, model/provider, running jobs, and recent outcomes.
- Use nested cards for cron jobs, skills, memory, tool activity, and logs.
- Preserve generous internal padding, but use compact typography inside dense operational components.
- Let status colors supplement the blue system. Blue remains the brand/action color, not the only state color.

## Elevation & Depth

Depth should be soft and cool-toned.

Primary elevation uses blue-tinted shadows such as `0 20px 44px rgba(27, 64, 129, 0.12)`. Smaller cards use lighter shadows such as `0 10px 22px rgba(37, 79, 150, 0.08)`.

Use elevation to separate important surfaces from the ambient background. Do not create heavy drop shadows, harsh dark overlays, or stacked material layers. Borders carry more of the structure than shadows do.

Ambient depth comes from three elements:

1. A radial blue-white page background.
2. A subtle 42px technical grid texture with very low opacity.
3. Soft blurred blue orbs at the page edges.

For Hermes, the grid texture is especially useful. It can make the dashboard feel technical and system-oriented while still matching the personal site.

## Shapes

The shape language is rounded and friendly, but not bubbly.

- Hero panels: 26px radius.
- Standard panels: 24px radius.
- Profile cards and workflow cards: 18px radius.
- Project cards and callouts: 16px radius.
- Smaller cards and code blocks: 12px to 14px radius.
- Buttons and pills: fully rounded with 999px radius.

Use consistent rounded geometry across cards, buttons, images, badges, panels, and dashboard widgets. Avoid sharp enterprise rectangles unless displaying dense data where compactness matters.

## Components

`hero-panel` is the most expressive container. It uses a pale paper surface, cool border, large radius, and soft shadow. Use it for page introductions, overview states, or a Hermes dashboard command-center header.

`section-panel` is the default major content container. Use it for homepage sections, article panels, dashboard sections, settings groups, and high-level modules.

`feature-card` is for nested content: project cards, workflow steps, dashboard widgets, job summaries, skill cards, and status cards. Cards should include a short heading and useful explanatory text. They should not become dense walls of copy.

`callout` is a pale highlighted block with a strong blue left border in CSS. Use it when one idea should anchor a section. Do not use callouts for repeated summaries.

`button-primary` is reserved for the strongest action in a local area. It uses a cobalt-to-navy blue treatment with white text and soft elevation.

`button-secondary` is a low-emphasis action. It uses a pale blue fill and blue text. Use this for secondary navigation, optional actions, and dashboard filters.

`code-block` uses a dark navy surface with pale text. For Hermes, this treatment should extend to logs, prompt examples, terminal snippets, and tool-call previews.

Dashboard-specific components should inherit this language:

- **Agent status card:** feature-card surface with an uppercase status label, bold title, and concise details.
- **Cron job card:** feature-card surface with next run, last outcome, and a small status badge.
- **Tool activity row:** compact cards or pills with blue outlines and muted text.
- **Log panel:** code-block surface for raw logs, or a white panel with dark navy monospace rows for mixed operational readability.
- **Approval drawer:** section-panel surface with primary and secondary pill buttons.
- **Skill card:** feature-card surface with label, short description, and category pill.

## Do's and Don'ts

Do:

- Use Pearl with a gentle blue tint around the edges.
- Use navy text instead of black.
- Use Danko Digital sparingly. Keep everyday text in Arial.
- Keep copy short, direct, and human.
- Use uppercase tracked labels for structure and metadata.
- Use rounded white panels with blue-gray borders.
- Use soft blue gradients and shadows only when they support clarity.
- Give cards enough breathing room.
- Use the dark navy code-block treatment for technical snippets and logs.
- Let the Hermes dashboard feel operational while staying calm and approachable.

Don't:

- Turn the theme into a dark terminal UI.
- Use harsh black, flat gray enterprise surfaces, or generic admin-dashboard chrome.
- Overuse glow, glass, neon, or heavy gradients.
- Make every component blue; blue should guide attention and action.
- Crowd dashboards with dense tables when a summarized card or timeline would communicate better.
- Use corporate or AI-generated marketing language.
- Add decorative icons or charts unless they clarify the actual work.
- Mix unrelated accent colors into the core brand palette.
