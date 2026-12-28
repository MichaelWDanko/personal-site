# Danko Digital and the brand page

Use the [brand page](../../brand/index.html) and its [Markdown companion](../../brand/index.html.md) as the current source of truth for the identity used in [DESIGN.md](../../DESIGN.md). This guide explains how to maintain those sources. Keep the exact palette, type specifications and artwork references in the brand materials.

## What the page should do

Keep the first-person story of how Mike adapted Manrope using the curves of the MWD. wordmark. People should be able to see the colors, try their own heading and download the files they need. The Markdown version should give someone using the identity in another project the same information without needing to interact with the page.

## Keep the formats together

- Check color names, values, uses, font weights and fallbacks against [identity.css](../../brand/identity.css). Keep the page layout and sample styling in [guide.css](../../brand/guide.css). Resolve discrepancies in the brand materials before carrying a decision into the shared design guidance.
- Distinguish the three sample weights from the full [font download](../../fonts/danko-digital.zip). Preserve the [installation instructions](../../fonts/README.txt), [license](../../fonts/OFL.txt) and attribution when updating the [type build](../../brand/source/build_type.py).
- Preserve the [wordmark](../../images/mwd-wordmark.svg) proportions, curved period and light and dark treatments. The [artwork renderer](../../brand/source/artwork.cjs) produces the [profile banner](../../images/mwd-profile-banner.png) and [link preview](../../images/mwd-link-preview.png). The mesh is decorative.
- For identity changes, check which exports need refreshing, including the [one-page PDF](../../output/pdf/mwd.pdf) and [complete ZIP](../../output/MWD.zip). Verify the packaged files against their sources. Keep the Markdown discoverable through the page’s alternate link and [llms.txt](../../llms.txt).

## Check a revision

Compare the visible swatches with their labels and the Markdown values. Type a heading, verify all three samples change and clear the field to restore their defaults. Check wrapping at phone width, keyboard access and the individual and bundled downloads.
