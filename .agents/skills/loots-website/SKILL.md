---
name: loots-website
description: Build, maintain, verify and publish the LOOTS research laboratory Astro website.
---

# LOOTS website development skill

Implementation update, 20 November 2026: the production application is at the workspace root, uses Astro 7 and schema-validated JSON collections, and targets GitHub Pages under `/loots-website/`. Read the maintained `docs/` guides for current commands, verification and deployment status. METACUC has been verified as the metal-composites grant IP-2019-04-5424. No supplied image directories contained media. Preserve original inputs locally and keep them out of Git.

## Mission
Build a restrained, elegant, accessible, fast research website for the Laboratory for Optics and Optical Thin Films (LOOTS), Ruđer Bošković Institute, Zagreb, Croatia. Keep the existing Astro project and its genuine images/content wherever useful. Aim for complete delivery, not isolated demos.

## Required pages
Home, About, Research, Projects, Facilities, Team, Publications, Gallery, Contact, and 404. Use semantic HTML, mobile-first layouts, accessible navigation, descriptive alt text, appropriate metadata and fast static delivery.

## Visual identity
White/off-white backgrounds; charcoal text; subtle navy and interference-blue accents. Optical thin-film motifs may use restrained CSS/SVG interference fringes, layer diagrams, reflectance curves or refraction geometry. Avoid overdesigned gradients, parallax, glassmorphism, intrusive motion, generic fake lab photos and stock science claims. Respect reduced-motion settings.

## Scientific scope
1. Optical thin-film materials: nanostructure-controlled optical properties, metal–dielectric nanocomposites, plasmonic coatings and sensing, unusual dielectric response.
2. Optical coatings and electromagnetic structures: design, fabrication and characterisation of coatings and 2D/3D structures shaping light.
3. Numerical modelling in nano-optics: plasmonic nanoparticles, metasurfaces, optical traps and strongly focusing systems.
Facilities may include thin-film deposition, chemical nanoparticle synthesis, spectrophotometry, ellipsometry and electromagnetic modelling; verify exact instruments before publishing.

## Team roster — verify titles and public details
Jordi Sancho Parramon (department head; do not assume lab-head title); Stefano A. Mezzasalma; Vesna Janicki; Vesna Blažek Bregović; Matej Bubaš (current permanent member); Ismail Abdelhamid Mohamed Ibrahim; Hrishikesh Kamble; Isuf Tredhaku; Ivan Petranović. Former members: Petar Pervan, Elizabeth Hedl, Boris Okorn, Nirmala D'Souza. Use existing portraits if filenames and identities match. Never invent phone, office, academic profile, photo, research interests or email.

## Projects — authoritative facts and editorial treatment
Store records in Astro content collections with title, acronym, PI, start/end dates, funding agency, grant code, status, summary, source URLs, and optional image. Active/completed status should follow dates and authoritative records; do not assert ongoing funding from old grants.

- POTENTIALS — Plasmon-Assisted Secondary Nucleation and Growth of Nanoparticles; PI Stefano Antonio Mezzasalma; HRZZ-IP-2022-10-3456; 2023-12-31 to 2027-12-30; €194,253 (user-provided; verify before public display). https://www.irb.hr/Istrazivanja/Projekti/Sekundarna-nukleacija-i-rast-nanocestica-uz-pomoc-plazmona
- Metal Composites for Ultrathin Infrared Coatings — PI Jordi Sancho Parramon; HRZZ; 2020-02 to 2024-01. https://www.irb.hr/eng/Research/Projects/Metal-composites-for-ultrathin-infrared-coatings
- PAMSEC — Plasmonic Alternative Materials for Solar Energy Conversion; PI Jordi Sancho Parramon; HRZZ; 2017-06-01 to 2019-05-31; user-supplied code PKP-2016-06 (verify code). Investigated abundant Al/Cu and alloys with Ag/Au, thin-film and post-deposition nanostructuring, numerical modelling and solar-energy applications. https://www.irb.hr/eng/Divisions/Division-of-Materials-Physics/Laboratory-for-optics-and-optical-thin-films/Projects/Plasmonic-alternative-materials-for-solar-energy-conversion
- Optical Metasurfaces Fabricated by Focused Ion Beam — PI Jordi Sancho Parramon; bilateral collaboration with University of Maribor; completed 2017-01-31; thin films, focused-ion-beam patterning and epsilon-near-zero metasurfaces. https://www.irb.hr/eng/Divisions/Division-of-Materials-Physics/Laboratory-for-optics-and-optical-thin-films/Projects/Optical-metasurfaces-fabricated-by-focused-ion-beam
- REPTOSNANODOPS — Electric Field Assisted Dissolution in Thin Optical Films — Nanostructuring, Doping, Porous Layers; PI Vesna Janicki; HRZZ IP-2016-06-2168; 2017-09-01 to 2021-08-31; €124,693.08. EFAD-based doping, porous layers and restructuring. https://www.croris.hr/projekti/projekt/3432
- Towards Technology for Low-Cost Production of Nanostructures by Electric Field Assisted Dissolution of Conductive Thin Films — PI Vesna Janicki; BICRO; completed 2017-05; verify exact dates and identifiers.

Additional user-supplied reference: https://sites.google.com/view/metacuc — inspect and identify its relationship to LOOTS before labelling it as a project, collaboration or external resource.
Additional project website: https://sites.google.com/view/reptosnanodops/news
Academic profile link awaiting member attribution: https://scholar.google.com/citations?user=MZ8cfJ0AAAAJ&hl=en

## Editorial integrity
Prefer official IRB, funder, CroRIS and DOI sources. Record provenance for project facts. Clearly distinguish user-supplied details awaiting verification from verified facts. Do not infer scientific results from project aims. Never invent affiliations, publication records, equipment models, collaborator logos or funding acknowledgement text. Obtain permission/approval for photos and sensitive unpublished work. For external logos, use official assets in accordance with their usage guidelines; link logos to partner sites and avoid implying endorsement.

## Architecture and maintenance
Keep content separate from presentation. Prefer Astro content collections for projects, members, news, publications and gallery; use schemas and documented templates. GitHub is the source of truth. Configure static deployment to GitHub Pages with the correct base path and GitHub Actions. A CMS is optional until secure authentication and editing are genuinely configured; do not pretend a CMS is working. Keep README instructions for future edits directly through GitHub.

## Workflow
1. Inspect repository tree, existing content, assets, Git status and remote; preserve useful work.
2. Build consistent design system and all required routes.
3. Populate verified content and use empty/omitted fields for missing facts.
4. Test responsive layout, keyboard navigation, contrast, images, links, TypeScript and production build.
5. Configure GitHub Pages workflow, base path and README.
6. Commit and push only to verified authorised repository; never force-push.
7. Report delivered pages, tests, deployment URL (only if confirmed), and unresolved data requests.

## Scientific and design correction (23 November 2026)

The latest user brief supersedes the original kit: Matej Bubaš is a CURRENT PERMANENT member. Never move him to former members. Use an academic directory grouped by institutional position. Verified emails, ORCIDs and profile evidence are in members.json.

Describe optical thin-film materials, metal–dielectric nanocomposites, plasmonics, coatings and electromagnetic modelling specifically. Use white/navy/cobalt with selective cyan/violet. The coating schematic must show contiguous layers on a substrate with physically consistent beams. Home news uses real dates, pauses on hover/focus and by button, and respects reduced motion. Keep detailed funding on Projects; do not overemphasise POTENTIALS.

The bibliography has 45 verified records through 2026, with per-record metadata sources and laboratory connection. Equipment is a validated collection: separate LOOTS, shared IRB, documented experimental systems with unconfirmed custody, collaborators and software. Never infer ownership from a paper. Consult docs/MISSING_INFORMATION.md for unconfirmed fields.
