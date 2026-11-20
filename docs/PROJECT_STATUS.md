# Project status — 20 November 2026

## Implementation

All nine requested main pages are implemented, plus a custom 404 and accessibility/privacy page. Shared responsive navigation, footer, metadata, canonical URLs, favicon, social preview, sitemap and robots file are included. Projects, members, publications, news and gallery use validated content collections.

Six project records include the requested seven names because METACUC and Metal Composites for Ultrathin Infrared Coatings refer to the same grant. The site has eight current members, five former members, six verified selected publications and one sourced Institute news item. Search/year filters work without a backend. Approved photos/videos remain a content dependency; the gallery currently presents an original conceptual optics illustration.

## Validation

- Astro 7.4.13; check: zero errors, warnings or hints.
- Production build: 11 HTML pages and XML sitemap.
- Static test: all local links, anchors, images, metadata, heading presence and duplicate record/DOI checks pass (267 local references before addition of external member profiles).
- npm audit: zero vulnerabilities after upgrading the original Astro 6 dependency.
- Browser: all 11 pages checked at 1440 px desktop, 768 px tablet and 390 px mobile; no horizontal overflow. Loaded images are valid; no browser console errors/warnings observed.
- Publication search tested with an author, a combined year filter and no-result query (2, 1 and 0 matches). Mobile menu opens and Escape closes it. Skip link and focus styling are present; basic keyboard testing completed. This is not a certified WCAG audit.
- Eight principal text/background colour combinations passed a 4.5:1 contrast check; measured ratios range from 5.59:1 to 13.90:1.
- Institutional and project source URLs returned HTTP 200. Two publisher endpoints reject automated HEAD requests with HTTP 403; their references were independently verified through the web reader and bibliographic sources. No known broken local navigation.
- Empty gallery content produces an intentional Astro content-loader warning; no public placeholders are emitted.

## Deployment

Dedicated public repository created: https://github.com/hrishis0218/loots-website

Live website: https://hrishis0218.github.io/loots-website/

GitHub Pages is enabled with `build_type: workflow`. The first production deployment succeeded from commit `839b2f9`. Both the build and deployment jobs succeeded: https://github.com/hrishis0218/loots-website/actions/runs/44747247075. The live homepage was opened and visually verified in the browser. There are no deployment or authentication blockers.

The final documentation-only commit records this result with `[skip ci]`; it does not change rendered website content. Subsequent content/application commits trigger normal validation and deployment.

## Maintenance

Use the GitHub JSON editing workflow in CONTENT_GUIDE. Source provenance is in SOURCES; missing media, role confirmations and inventory are in MISSING_INFORMATION. No CMS is installed because authentication and editing have not been verified. Original files and staged starter are preserved locally and excluded from publication.
