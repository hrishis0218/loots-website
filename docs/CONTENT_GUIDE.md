# Editing content

Content is plain UTF-8 JSON, edited directly in GitHub. Each collection is an array; every record needs a stable, unique `id`. Keep commas between records, double quotes around strings and no trailing commas. Unknown optional data must be `null` or omitted as the schema permits.

| Content | File | Notes |
| --- | --- | --- |
| Projects | `src/content/projects.json` | Exact ISO dates, PI, funding, verified identifier and source links. Status is derived at build time. |
| Team | `src/content/members.json` | Group, public role, optional photo/email/profile/interests. Do not infer credentials or addresses. |
| Publications | `src/content/publications.json` | Complete authors, year, journal, volume, page/article number, verified DOI and source. `featured` controls home selection. |
| News | `src/content/news.json` | Real announcement date, short summary and original source. Home sorts newest first. |
| Gallery | `src/content/gallery.json` | Image/video, relative asset path, category, caption, meaningful alt text and provenance. |
| Contact | `src/content/site.json` | Shared verified contact details. |
| Research | `src/content/research.json` | Three principal areas and related sources. |

## Workflow

1. Open the file on GitHub and select Edit.
2. Copy a record from `docs/templates/` into the array. Replace every example value with verified content. Templates are not rendered.
3. For photos, upload the approved image to `public/images/` and reference it as `images/filename.jpg` (without a leading slash). Use compressed images, preferably under 300 KB, with explicit identity and consent. Never use external portraits without permission.
4. Commit to a new branch and open a pull request. Check the build result and review the scientific facts.
5. Merge to main. The Pages workflow publishes the site. Check the Actions result before announcing the change.

For videos, use an approved MP4/WebM with a local poster and captions where speech is present; keep repository size modest. The current gallery has no media records because none were supplied. A conceptual illustration is shown instead. Photo/video categories and native controls appear when records exist.

## Scientific editorial policy

Verify bibliographic metadata against DOI/publisher/CroRIS/FULIR. Do not infer results from aims. Cite source URLs in records. METACUC is the 2020–2024 metal-composites project, not an additional duplicate grant. The separate doctoral-training record DOK-2021-02-7236 must not be conflated with IP-2019-04-5424.

The latest user correction supersedes the original kit: Matej Bubaš is a current permanent member. Jordi is not labelled laboratory head; leadership titles conflict between the original brief and the institutional page. See MISSING_INFORMATION.

## Optional CMS evaluation

[Pages CMS](https://pagescms.org/docs/) can edit GitHub-backed content and media without changing this static deployment architecture. Its GitHub sign-in, repository permissions and a real save/build round trip have not been verified for this repository. Consequently no `.pages.yml` or nonfunctional admin UI is installed. Direct GitHub editing is the supported workflow. Add a CMS only after authentication and editing have been verified with the owner.

## Revised structured fields

Member groups: Scientific staff, Professional staff, Senior assistants, Assistants, Former members. Public phone is optional; links contain verified label/url pairs; evidence records identity and specialisation sources. Missing fields are omitted, not filled with guessed identities.

Equipment is in src/content/equipment.json, validated by the equipment collection. Every record has a location/status group and source links. Range statements must distinguish reported experiment settings from rated instrument specifications.

Publications include connection and metadataSources for review. Use full publisher author lists and deduplicate DOI case-insensitively. Journal issue year governs grouping. News may report publications using the actual publication date, clearly labelled as such. Do not refresh old dates.
