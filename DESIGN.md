---
version: alpha
name: Michael W. Danko Personal Site
description: Michael W. Danko’s MWD. wordmark, Danko Digital typeface, and guidance for designing the site in light and dark appearances.
colors:
  ink: "#142033"
  period-blue: "#286DB4"
  cobalt: "#214EDA"
  sky: "#55C4FA"
  pearl: "#F5F5F6"
  navy: "#091B34"
  white: "#FFFFFF"
  surface-dark: "#102B4B"
  secondary-text-light: "#4C6077"
  secondary-text-dark: "#B3C9DF"
  article-text-light: "#33445A"
  article-text-dark: "#D7E5F4"
typography:
  home-title:
    fontFamily: Danko Digital
    fontSize: 4.05rem
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.024em"
  work-heading:
    fontFamily: Danko Digital
    fontSize: 4.1rem
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.024em"
  article-body:
    fontFamily: Arial
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  article-button:
    fontFamily: Arial
    fontSize: 0.72rem
    fontWeight: 700
    letterSpacing: "0.06em"
  mono:
    fontFamily: ui-monospace
    fontSize: 0.82rem
    fontWeight: 400
    lineHeight: 1.65
rounded:
  project-card: 0px
  article-panel: 2px
  brand-control: 4px
  pill: 999px
spacing:
  project-gap: 1.5rem
  article-paragraph: 1.15rem
  article-section: 4.2rem
components:
  page-light:
    backgroundColor: "{colors.pearl}"
    textColor: "{colors.ink}"
  page-dark:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.pearl}"
  link-light:
    textColor: "{colors.period-blue}"
  link-dark:
    textColor: "{colors.sky}"
  project-card-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.project-card}"
  project-card-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.pearl}"
    rounded: "{rounded.project-card}"
  article-button-primary:
    backgroundColor: "{colors.period-blue}"
    textColor: "{colors.white}"
    typography: "{typography.article-button}"
    rounded: "{rounded.pill}"
  code-block:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.pearl}"
    typography: "{typography.mono}"
    rounded: "{rounded.article-panel}"
---

# Michael W. Danko’s personal site

The blue period in the MWD. wordmark gives the site its link color on light backgrounds. Michael adapted Manrope to create Danko Digital, carrying the curves of the M and W into the rest of the alphabet.

The [brand page](brand/index.html) and [its Markdown companion](brand/index.html.md) are the source of truth for the identity. This guide explains how to use it on the site. See the [brand maintenance guide](docs/pages/brand.md) for the downloads, artwork and print version.

## Wordmark and artwork

Use the [MWD. wordmark](images/mwd-wordmark.svg) at its original 375 × 100 proportions. Keep the curved period next to the D. Choose the colors for the background directly behind the mark, even when it differs from the rest of the page.

- On light backgrounds, use Ink for the initials and Period Blue for the period.
- On Navy, use Pearl for the initials and Sky for the period.

The mesh is a flowing, three-dimensional wireframe landscape. Use fine blue lines, subtle gradients and occasional highlighted points. Let the mesh recede behind the lettering and leave open space around the mark. The peaks are decorative. Avoid labels, scales or other details that suggest they represent data.

The [profile banner](images/mwd-profile-banner.png) is 1584 × 396 pixels. The wordmark sits on the right so a profile photo can overlap the lower left.

The [link preview](images/mwd-link-preview.png) is 1200 × 630 pixels. Center the wordmark and Michael W. Danko’s name above the mesh on Navy so both stay visible in a square crop. Use `https://michaelwdanko.com/images/mwd-link-preview.png` for Open Graph and Twitter cards.

## Colors

These six colors stay the same across appearances. The CSS names below identify the existing variables in [identity.css](brand/identity.css).

| Color | Hex | CSS variable | Use |
| --- | --- | --- | --- |
| Ink | `#142033` | `--mwd-ink` | Text and initials on light backgrounds |
| Period Blue | `#286DB4` | `--mwd-blue` | Period on light backgrounds, links and primary buttons |
| Cobalt | `#214EDA` | `--mwd-mesh` | Mesh lines and points |
| Sky | `#55C4FA` | `--mwd-sky` | Period, links and small details on Navy |
| Pearl | `#F5F5F6` | `--mwd-pearl` | Light page background and initials on Navy |
| Navy | `#091B34` | `--mwd-navy` | Dark backgrounds and code panels |

## Light and dark appearances

Every new page must follow the visitor’s system appearance automatically, including changes while the page is open. Declare `color-scheme: light dark` for native controls and use `@media (prefers-color-scheme: dark)` to switch shared color variables. Keep the same layout and reading order in both appearances.

Name each interface color for its job. For example, use a variable like `--link-color` to switch links from Period Blue to Sky without changing the fill of a primary button.

| Role | Light | Dark |
| --- | --- | --- |
| Page background | Pearl | Navy |
| Primary text | Ink | Pearl |
| Links and keyboard focus | Period Blue | Sky |
| Card surface | White `#FFFFFF` | `#102B4B` |
| Secondary text | `#4C6077` | `#B3C9DF` |
| Article body text | `#33445A` | `#D7E5F4` |

The additional surface and text colors support readability on the site. Keep photographs, product artwork and brand swatches in their original colors. Adapt the surrounding surface when an image needs more separation.

## Typography

Use Danko Digital Normal (400) for page titles and a few large headings. On the homepage, those include the work section heading and the Danko Digital card title.

Use `Arial, Helvetica, system-ui, sans-serif` for paragraphs, navigation, buttons and smaller headings. Use system monospace for code. Short technical labels and metadata can also use monospace when it helps distinguish them from the surrounding text.

The brand page demonstrates Light (300), Normal (400) and Heavy (800). The [font download](fonts/danko-digital.zip) includes seven weights from 200 to 800, a variable version, desktop TTFs, web WOFF2s, CSS and [setup instructions](fonts/README.txt). Keep the [SIL Open Font License](fonts/OFL.txt) with the fonts when sharing them.

## Page layouts

Use spacing and type to show how ideas fit together. A thin divider can separate sections. Skip decorative rules beside headings and numbers that serve no purpose. Keep copy direct and give each section enough room to read comfortably.

These examples come from the [site styles](assets/shared/site.css) and [brand page styles](brand/guide.css). The homepage heading sizes in the frontmatter are desktop maximums. Scale them down as the viewport narrows.

| Page | Layout |
| --- | --- |
| [Homepage](index.html) | Center the page within 1380px. Keep the introduction and main sections open. Arrange square-cornered project cards in two columns, then stack them on narrow screens. |
| Articles | Keep prose within 900px. Give wider tables and diagrams their own space. Article panels, workflow cards, callouts and code blocks use 2px corners. |
| [Brand page](brand/index.html) | Center a sheet up to 1080px wide. In light mode, use white on `#E9EEF4`. Separate sections with fine lines. The type tester and download button use 4px corners. |

The homepage and articles use subtle blue gradients for depth. A fine border and a soft shadow can lift a card off the page. Keep the brand page simple so the swatches and type samples are easy to compare.

## Project cards

Cards that link to products such as Tether, Cove Mail, TurfNote and Keystone can use each product’s own colors in the preview area. The background, logo, illustration or sample interface can reflect the product people will see when they follow the link.

Keep the surrounding cards consistent across the grid. Use the same frame, preview height, spacing, typography and link or button styles at each screen size. The card surface, border, copy and focus indicator follow the site’s light or dark appearance.

Give each card a clear title and a concrete reason to follow the link. Give distinct destinations their own actions.

## Shared components

- **Primary buttons** use solid Period Blue with white text. Reserve the strongest treatment for the main action in a group. Homepage and article buttons use pill shapes. A text link or lightly tinted button works for a secondary action.
- **Callouts** use a subtle tint and a blue left border to draw attention to one idea. Avoid repeating the surrounding paragraph.
- **Code blocks** use Pearl monospace text on Navy. On a Navy page, use a visible border to distinguish the block from the page.
- **Tables and diagrams** need a short introduction and clear labels. Keep dense tables horizontally scrollable within their container on small screens. Use labels or shapes alongside color to convey meaning.

## Check a page

Review new and revised pages at phone and desktop widths in both appearances. Switch the system appearance while the page is open. Check the wordmark, navigation, body text, links, buttons, native controls, tables, diagrams and code samples against their actual backgrounds. Tab through the page and check focus, hover and selected states. Confirm that motion respects the visitor’s reduced motion preference.
