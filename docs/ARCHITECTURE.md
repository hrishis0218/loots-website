# Architecture

The application lives at the workspace root. Astro statically renders all pages. TypeScript uses Astro's strict configuration. There is no server runtime, database or framework hydration.

`src/content.config.ts` validates projects, members, publications, news, gallery and equipment with Astro content collections and Zod. JSON arrays in `src/content/` are the single source of truth. `site.json` holds institutional contact data; `research.json` holds the three research areas. UI components do not duplicate publication or project records.

`src/layouts/Layout.astro` owns metadata, navigation and footer. `src/lib.ts` centralises base-aware paths, date presentation and project lifecycle status. `src/components/` contains the optics schematic, publication entry, funding panel and page introduction. `src/styles/global.css` defines the responsive system.

Routes: home, about, research, projects, team, facilities, publications, gallery, contact, accessibility and 404. The XML sitemap excludes 404. Interactive navigation and filters are small local scripts; all scientific content is available in generated HTML without JavaScript.

Public assets are in `public/`. The original SVG schematic and social-preview artwork are code-native illustrations. `social.png` is the raster social preview. HRZZ is an unmodified official logo; keep its white surround and proportions.

GitHub Actions uses Node 24, `npm ci`, Astro check, build and static output validation, then the official Pages artifact/deploy actions. `site` and `base` in `astro.config.mjs` target hrishis0218/loots-website. Changing the repository name also requires changing the sitemap, robots URL and static test base.

The original repository had no commits, no remote and a staged starter deleted from disk. Its staged patch was preserved in `.local-backup/original-staged.patch`. Legacy inputs remain local and ignored. `.local-backup/seed-content.mjs` documents the initial migration only; do not rerun it over edited content.

The homepage news strip has CSS motion, hover/focus pause, an explicit pause button and a static reduced-motion layout. Staff use directory rows without invented portrait placeholders. Equipment entries are grouped by location and evidence status.
