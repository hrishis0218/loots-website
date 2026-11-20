# LOOTS laboratory website

Static Astro website for the Laboratory for Optics and Optical Thin Films, Ruđer Bošković Institute, Zagreb.

## Develop and validate

Use Node 24 LTS (minimum 22.12) and npm.

```sh
npm ci
npm run dev
npm run check
npm run build
npm test
npm run preview
```

Open the printed local URL with `/loots-website/`. The production base is intentional: internal links and assets use the same path as GitHub Pages.

## Edit content on GitHub

Open a JSON file in `src/content/`, select the pencil button, make the edit and commit to a branch. Open a pull request and wait for the validation workflow. Merge into `main` to deploy. See [the content guide](docs/CONTENT_GUIDE.md) and [templates](docs/templates/). No database or CMS is required.

## Deployment

Target repository: `https://github.com/hrishis0218/loots-website`.
Live website: https://hrishis0218.github.io/loots-website/ — deployed and verified on 20 November 2026. See PROJECT_STATUS for validation evidence.

Set repository Settings → Pages → Source to **GitHub Actions**. `.github/workflows/deploy.yml` checks, builds, tests and deploys `dist/` on pushes to main. Pull requests run validation without deploying. A monthly build refreshes date-dependent project status.

Only the root Astro application is published. The supplied legacy website, research-agent directory, archives and original staged Git patch are preserved locally and ignored. Never add them wholesale: they are not the website source and may contain unrelated material.

## Project knowledge

- [Architecture](docs/ARCHITECTURE.md)
- [Content and editing](docs/CONTENT_GUIDE.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Project status](docs/PROJECT_STATUS.md)
- [Missing information](docs/MISSING_INFORMATION.md)
- [Source verification](docs/SOURCES.md)

Read `AGENTS.md` and `SKILL.md` before changes. The website has no analytics, external fonts, contact-form backend or automatic publication import. Never publish unverified references or substitute stock imagery for actual laboratory photographs.
