# LOOTS website — agent instructions

Project: Laboratory for Optics and Optical Thin Films (LOOTS), Ruđer Bošković Institute, Zagreb, Croatia.

Before editing, read `.agents/skills/loots-website/SKILL.md`. Treat it as the project brief and scientific editorial policy. Inspect the existing Astro project, preserve valid content and images, and implement a coherent production-quality website. Do not replace genuine research content with invented filler.

Work autonomously through implementation, testing, documentation and GitHub Pages deployment configuration. Do not claim a deployment or CMS works unless verified. Do not overwrite Git remotes, force-push, publish unpublished material, or commit secrets. Ask for approval only when needed for access, repository creation, public publication, or irreversible actions.

Maintain structured content separately from UI components. Record unknown data as null or omit it; never invent member contact information, research results, funders or project identifiers. Run available Astro checks and build, then report exact results and outstanding blockers.

## Implemented architecture (20 November 2026)

Root Astro 7 static application, with validated JSON content collections in `src/content/`. Read `docs/ARCHITECTURE.md`, `docs/CONTENT_GUIDE.md`, `docs/SOURCES.md` and `docs/PROJECT_STATUS.md` before changes. `SKILL.md` at root mirrors the editorial brief; `.agents/skills/loots-website/SKILL.md` is the skill entry point.

Run `npm ci`, `npm run check`, `npm run build`, `npm test`. Node 24 LTS is used in CI. Every internal URL must use `path()` from `src/lib.ts` because the Pages base is `/loots-website/`. Do not add dependencies without a concrete need. No database, tracking, external fonts or contact-form service.

METACUC is the acronym of the 2020–2024 metal-composites grant IP-2019-04-5424; do not duplicate it. Matej Bubaš is a current permanent member per the latest correction, superseding the original kit. The four former members are Petar Pervan, Elizabeth Hedl, Boris Okorn and Nirmala D'Souza. Do not assign Jordi a laboratory-head title. Use only verified bibliographic metadata.

Original inputs and the staged-starter backup are preserved locally and ignored; never `git add` the legacy `lab-website`, `lab-research-agent`, ZIPs or `.local-backup`. No original photos were present. The empty media collection is intentional; use the scientific illustration until approved photos/videos arrive. Never rerun `.local-backup/seed-content.mjs` over maintained content.

Scientific descriptions must name thin-film materials, metal–dielectric composites, plasmonics and nano-optical modelling. Preserve the contiguous coating schematic and accessible news controls. Equipment ownership requires institutional evidence; experimental use alone is insufficient. Publication records include metadataSources and connection. Read the revised SOURCES and MISSING_INFORMATION before adding identities or inventory.
